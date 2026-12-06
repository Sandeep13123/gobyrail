import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import profileRoutes from "./routes/profile.js";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import bookingRoutes from "./routes/booking.js";
import walletRoutes from "./routes/wallet.js";
import masterPassengerRoutes from "./routes/masterPassenger.js";
import searchHistoryRoutes from "./routes/searchHistory.js";
import favouriteRouteRoutes from "./routes/favouriteRoute.js";
import journeyReminderRoutes from "./routes/journeyReminder.js";
import notificationRoutes from "./routes/notification.js";
import transactionRoutes from "./routes/transaction.js";
dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const URLS = {
    stations: "https://raw.githubusercontent.com/datameet/railways/master/stations.json",
    trains: "https://raw.githubusercontent.com/datameet/railways/master/trains.json",
    schedules: "https://raw.githubusercontent.com/datameet/railways/master/schedules.json"
};

let db = {
    stations: [],
    trains: [],
    schedules: [],
    byTrain: new Map(),
    ready: false,
    error: null
};

async function load() {

    try {

        console.log("Loading railway dataset...");

        const [sr, tr, cr] = await Promise.all(
            Object.values(URLS).map(url => fetch(url))
        );

        if (!sr.ok || !tr.ok || !cr.ok) {
            throw new Error("Could not download railway dataset");
        }

        const [sj, tj, cj] = await Promise.all([
            sr.json(),
            tr.json(),
            cr.json()
        ]);

        db.stations = (sj.features || [])
            .map(x => x.properties)
            .filter(x => x.code && x.name);

        db.trains = (tj.features || [])
            .map(x => x.properties)
            .filter(x => x.number);

        db.schedules = cj;

        for (const row of db.schedules) {

            const number = String(row.train_number);

            if (!db.byTrain.has(number)) {
                db.byTrain.set(number, []);
            }

            db.byTrain.get(number).push(row);

        }

        for (const rows of db.byTrain.values()) {

            rows.sort((a, b) =>
                (+a.day || 1) - (+b.day || 1) ||
                String(a.departure).localeCompare(String(b.departure))
            );

        }

        db.ready = true;

        console.log(
            `Ready: ${db.stations.length} stations, ${db.trains.length} trains, ${db.schedules.length} schedule stops`
        );

    } catch (err) {

        db.error = err.message;
        console.log(err);

    }

}

load();

app.use("/api", authRoutes);
app.use("/api/bookings",bookingRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/master-passengers", masterPassengerRoutes);
app.use("/api/search-history", searchHistoryRoutes);
app.use("/api/favourite-routes", favouriteRouteRoutes);
app.use("/api/reminders", journeyReminderRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/transactions", transactionRoutes);
app.get("/api/health", (req, res) => {
    res.json({
        ready: db.ready,
        error: db.error,
        stations: db.stations.length,
        trains: db.trains.length,
        scheduleStops: db.schedules.length
    });
});

app.get("/api/stations", (req, res) => {

    const q = String(req.query.q || "")
        .trim()
        .toLowerCase();

    if (q.length < 3) {
        return res.json([]);
    }

    const famous = {
        CSTM:1000,MMCT:990,BCT:980,BDTS:970,LTT:960,
        NDLS:950,DLI:940,HWH:930,SDAH:920,MAS:910,
        SBC:900,KSR:895,SC:890,HYB:880,VSKP:870,
        BZA:860,PUNE:850,ADI:840,JP:830,LKO:820,
        PNBE:810,CNB:800,BBS:790,ERS:780,TVC:770
    };

    const scored = [];

    for (const st of db.stations) {

        const name = st.name.toLowerCase();
        const code = st.code.toLowerCase();

        let score = 0;

        if (name.startsWith(q)) score = 400;
        else if (code.startsWith(q)) score = 350;
        else if (name.split(/\s+/).some(w => w.startsWith(q))) score = 300;
        else if (name.includes(q)) score = 200;
        else if (code.includes(q)) score = 150;

        if (score) {
            scored.push({
                st,
                score: score + (famous[String(st.code).toUpperCase()] || 0)
            });
        }

    }

    scored.sort(
        (a, b) =>
            b.score - a.score ||
            a.st.name.localeCompare(b.st.name)
    );

    res.json(scored.slice(0,20).map(x=>x.st));

});

app.get("/api/trains-between",(req,res)=>{

    const from=String(req.query.from||"").toUpperCase();
    const to=String(req.query.to||"").toUpperCase();

    const out=[];

    for(const [number,rows] of db.byTrain){

        let fi=-1;
        let ti=-1;

        for(let i=0;i<rows.length;i++){

            const code=String(rows[i].station_code).toUpperCase();

            if(code===from && fi<0){
                fi=i;
            }

            if(code===to && fi>=0 && i>fi){
                ti=i;
                break;
            }

        }

        if(fi>=0 && ti>fi){

            const f=rows[fi];
            const t=rows[ti];

            const meta=db.trains.find(
                x=>String(x.number)===number
            )||{};

            out.push({
                number,
                name:meta.name||f.train_name,
                departure:f.departure,
                arrival:t.arrival,
                fromDay:f.day,
                toDay:t.day,
                type:meta.type||"",
                distance:meta.distance||null
            });

        }

    }

    res.json(out);

});

app.get("/api/train/:number/schedule",(req,res)=>{
    res.json(
        db.byTrain.get(String(req.params.number)) || []
    );
});

app.get("/api/train/:number/live",(req,res)=>{
    res.status(501).json({
        error:"Real-time movement requires an authorized railway API."
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
});