import { useState } from "react";
import data from "./data.json";
import clsx from "clsx";

function pointsText(points: number) {
  if (points >= 81) {
    return "U JUST A WITTLE BABYYY. SNORK. GÅR DU ONLINE EGT? HAR DU NOEN GANG VÆRT PÅ GLØS ANNET ENN FORELESNINGER? DU HAR ET ROLIG OG FORSVARLIG STUDIELIV, OG DET ER HELT GREIT - MEN HUSK PÅ AT DU ER STUDENT OG DET ER NÅ LIVET ER, KANSKJE PÅ TIDE Å TA NOEN SJANSER?";
  } else if (points >= 61) {
    return "EN LOVLYDIG REBEL. DU HAR UTFORSKET LITT AV HVERT. MEN HOLDER DEG STORT SETT INNENFOR RAMMENE. DU HAR KANSKJE DRUKKET A4-KAFFEN ELLER HATT NOEN BENDERS, MEN DU ER LANGT FRA Å VÆRE EN TRUSSEL MOT SAMFUNNET. KEEP IT UP CHAMP!";
  } else if (points >= 41) {
    return "DET Å VÆRE STUDENT HANDLER VISST KUN OM STUDENTLIVET. ELLER? DU HAR VÆRT I NOEN DRØYE SITUASJONER. KANSKJE EN LITTA WALK OF SHAME ETTER EN TUR I BODEGAEN. DU LEVER LIVET, MEN HUSK Å TA VARE PÅ DEG SELV A TJOMMI";
  } else if (points >= 21) {
    return "DU ER PÅ KANTEN AV HVA SOM ER FORSVARLIG. DU HAR KANSKJE UTFORSKET GRENSENE BÅDE SOSIALT OG AKADEMISK. KANSKJE DU HAR STRØKET ALGDAT ELLER HOOKET NOEN I ONLINE, MEN HAR VI IKKE ALLE? DU ER DEFINITIVT EN ERFAREN STUDENT, MEN KANSKJE PÅ TIDE Å ROE NED LITT?";
  } else {
    return "SØK PROFESJONELL HJELP DU HAR VIRKELIG SPRENGT ALLE GRENSER KANSKJE DU HAR HACKET DEG INN PÅ BLACKBOARD ELLER TATT EKSAMEN FOR NOEN ANDRE. DU ER EN LEGENDE, MEN DET ER PÅ TIDE Å TA EN PAUSE OG REFLEKTERE OVER LIVSVALGENE DINE. VÆR SÅ SNILL.";
  }
}

export default function App() {
  const [checks, setChecks] = useState(0);
  const [showChecks, setShowChecks] = useState(false);

  return (
    <div className="flex align-middle flex-col py-4 w-full">
      <div
        className={clsx("h-fit columns-3 overflow-y-auto p-4", {
          hidden: showChecks,
        })}
      >
        <img src="rice.png" className="" />
        <h2 className="text-center text-blue-900 text-xl font-bold">
          - EN MÅTE Å RANGERE EN INFORMATIKERS USKYLDIGHET OG VERDIGHET
        </h2>
        <ol className="list-decimal list-inside ml-8">
          {data.map((item) => (
            <li>
              <label>
                <input
                  type="checkbox"
                  onChange={(e) =>
                    setChecks((prevChecks) =>
                      e.target.checked ? prevChecks + 1 : prevChecks - 1
                    )
                  }
                />
                <span className="ml-4">{item}</span>
              </label>
            </li>
          ))}
        </ol>
      </div>
      <div
        className={clsx("w-full flex justify-center py-8", {
          hidden: showChecks,
        })}
      >
        <button
          className="bg-white border-gray-300 border px-4 text-gray-800 cursor-pointer text-3xl rounded-lg"
          onClick={() => setShowChecks(true)}
        >
          Se score
        </button>
      </div>
      <div
        className={clsx("flex flex-col items-center", { hidden: !showChecks })}
      >
        <div className="w-96 flex flex-col justify-center text-center pt-16">
          <h2 className="text-4xl">Poengsum:</h2>
          <p className="text-red-800 text-6xl font-bold">{100 - checks}</p>
          <p className="text-left">{pointsText(100 - checks)}</p>
          <div className="my-4">
            <button className="bg-white border-gray-300 border px-4 text-gray-800 cursor-pointer text-3xl rounded-lg" onClick={() => setShowChecks(false)}>Ta på nytt</button>
          </div>
        </div>
      </div>
    </div>
  );
}
