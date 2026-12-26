// NC81.jsx — eigene Tab-Komponente fuer bye.ed.html
// Reine UI-State-Machine. Kein Hash-Beweis, kein Bus/RAID/SLI.
// Namen exakt: NC 81, pc, pz, pq, )( px, HALT, Mitte 41
import React, { useState, useRef } from "react";

const REIHENFOLGE = ["pc", "pz", "pq", ")( px"];
const KNOTEN = 1 + 3 + 9 + 81; // 94
const ZOOM = [1, 3, 9, 27, 81];
const BEK = {
  "pc": "Ich bin pc. Bekenntnis 1 von 4.",
  "pz": "Ich bin pz. Bekenntnis 2 von 4.",
  "pq": "Ich bin pq. Bekenntnis 3 von 4.",
  ")( px": ")( Ich bin px. Bekenntnis 4 von 4. Nur px loest HALT.",
};

export default function NC81() {
  const [bekannt, setBekannt] = useState([]);
  const [bekOut, setBekOut] = useState("Wartet 0/4. Grid sichtbar, aber gesperrt.");
  const [halt, setHalt] = useState(false);
  const [fokus, setFokus] = useState("FOKUS: —");
  const [log, setLog] = useState([
    "[01] NC 81 Tab geoeffnet",
    "[02] 94 Knoten = 1+3+9+81 · ZOOM 1-3-9-27-81",
  ]);
  const logN = useRef(2);
  const anhaengen = (s) => {
    logN.current += 1;
    setLog((alt) => [...alt, "[" + String(logN.current).padStart(2, "0") + "] " + s]);
  };

  const bekennen = (name) => {
    const istPx = name === ")( px";
    // HALT nach 4/4: )( px loest, zaehlt nicht doppelt
    if (halt && istPx && bekannt.length === 4) {
      setHalt(false);
      setBekOut("HALT geloest durch )( px. Grid klickbar.");
      anhaengen("HALT geloest durch )( px, schon 4/4");
      return;
    }
    if (bekannt.includes(name)) {
      anhaengen("SCHON BEKANNT " + name + " — kein HALT, nichts gezaehlt");
      return;
    }
    const erwartet = REIHENFOLGE[bekannt.length];
    if (name !== erwartet) {
      setHalt(true);
      setBekOut("HALT. Falsche Reihenfolge.\nErwartet: " + erwartet +
        "\nGekommen: " + name + "\nBekenntnis weiter in Reihenfolge, )( px als vierter loest HALT.");
      anhaengen("HALT falsche Reihenfolge: " + name + " (erwartet " + erwartet + ")");
      return;
    }
    // Richtige Reihenfolge laeuft auch bei HALT weiter, sonst Sackgasse.
    // HALT blockiert Grid, nicht pc pz pq.
    const neu = [...bekannt, name];
    setBekannt(neu);
    if (istPx && halt) setHalt(false);
    setBekOut(BEK[name] + "\nBekannt " + neu.length + "/4: " + neu.join(" ") +
      (neu.length === 4 ? "\nALLE BEKANNT 4/4 — Grid klickbar." : "\nNaechster: " + REIHENFOLGE[neu.length]));
    anhaengen("BEKENNTNIS " + name + " " + neu.length + "/4" + (istPx && halt ? " — HALT geloest" : ""));
  };

  const haltDruecken = () => {
    setHalt(true);
    setBekOut("HALT gesetzt. Grid blockiert. Nur )( px loest HALT.");
    anhaengen("HALT gesetzt — Grid blockiert");
  };

  const zelleKlick = (n) => {
    if (halt) { anhaengen("FOKUS blockiert (HALT): Feld " + n); return; }
    if (bekannt.length < 4) {
      setFokus("Gesperrt — Bekenntnis erst " + bekannt.length + "/4");
      anhaengen("FOKUS gesperrt " + bekannt.length + "/4: Feld " + n);
      return;
    }
    const abstand = Math.abs(n - 41);
    setFokus("FOKUS Feld " + n + (n === 41 ? " · Mitte 41" : " · Abstand " + abstand));
    anhaengen("FOKUS " + n + (n === 41 ? " (Mitte 41)" : " Abstand " + abstand));
  };

  const gridFrei = bekannt.length === 4 && !halt;
  return (
    <div style={S.wrap}>
      <h1 style={S.h1}>NC 81</h1>
      <p style={S.sub}>{KNOTEN} Knoten = 1+3+9+81 · ZOOM {ZOOM.join("-")} · Mitte 41</p>
      <div style={S.card}>
        <h2 style={S.h2}>1 · Bekenntnis</h2>
        <p style={S.sub}>Reihenfolge: pc → pz → pq → )( px</p>
        <div style={S.btnRow}>
          {REIHENFOLGE.map((name) => (
            <button key={name} onClick={() => bekennen(name)}
              style={{...S.btn, ...(bekannt.includes(name) ? S.ok : {}), ...(name === ")( px" ? S.px : {})}}>
              {bekannt.includes(name) ? name + " OK" : name + " bekennen"}
            </button>
          ))}
        </div>
        <pre style={S.pre}>{bekOut}</pre>
      </div>
      <div style={S.card}>
        <h2 style={S.h2}>2 · HALT</h2>
        <button onClick={haltDruecken} style={{...S.btn, ...S.haltBtn}}>HALT</button>
        <pre style={S.pre}>{halt ? "HALT aktiv — Grid blockiert. Nur )( px loest HALT." : "Kein HALT."}</pre>
      </div>
      <div style={S.card}>
        <h2 style={S.h2}>3 · NC 81 · Mitte 41</h2>
        <div style={{...S.grid, opacity: gridFrei ? 1 : 0.45}}>
          {Array.from({length: 81}, (_, i) => i + 1).map((n) => (
            <div key={n} onClick={() => zelleKlick(n)}
              style={{...S.cell, ...(n === 41 ? S.mitte : {}), cursor: gridFrei ? "pointer" : "not-allowed"}}>{n}</div>
          ))}
        </div>
        <pre style={S.pre}>{fokus}</pre>
      </div>
      <div style={S.card}>
        <h2 style={S.h2}>4 · Log append-only</h2>
        <pre style={S.pre}>{log.join("\n")}</pre>
      </div>
    </div>
  );
}
const S = {
  wrap:{padding:16,background:"#050807",color:"#d8e6da",fontFamily:"ui-monospace, monospace",minHeight:"100vh"},
  h1:{color:"#08f6e5",margin:"0 0 4px"}, h2:{color:"#08f6e5",fontSize:16,margin:"0 0 8px"},
  sub:{color:"#7fa38a",fontSize:13,margin:"0 0 8px"},
  card:{border:"1px solid #243146",background:"#0e1410",padding:14,borderRadius:12,margin:"12px 0"},
  btnRow:{display:"flex",flexWrap:"wrap",gap:8},
  btn:{font:"inherit",fontSize:15,padding:"14px 16px",minHeight:48,borderRadius:10,cursor:"pointer",border:"2px solid #243146",background:"#0b120e",color:"#d8e6da",flex:"1 1 40%"},
  ok:{border:"3px solid #0f0",background:"#132"}, px:{border:"3px solid #ff0"},
  haltBtn:{border:"3px solid #f00",background:"#300",color:"#fdd"},
  pre:{whiteSpace:"pre-wrap",background:"#000",padding:12,borderRadius:10,fontSize:13,marginTop:10},
  grid:{display:"grid",gridTemplateColumns:"repeat(9, 1fr)",gap:4},
  cell:{border:"1px solid #333",textAlign:"center",padding:"10px 0",fontSize:13,borderRadius:4,userSelect:"none"},
  mitte:{background:"#ffcc44",color:"#000",fontWeight:700},
};
