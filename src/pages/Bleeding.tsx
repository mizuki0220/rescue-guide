import { Link } from "react-router-dom";

import step1 from "../assets/bleeding/step1.png";
import step2 from "../assets/bleeding/step2.png";
import step3 from "../assets/bleeding/step3.png";
import step4 from "../assets/bleeding/step4.png";
import step5 from "../assets/bleeding/step5.png";

export default function Bleeding() {
  return (
    <main className="min-h-screen bg-slate-100 p-5">
      <div className="mx-auto max-w-md">
        <Link
          to="/"
          className="inline-block rounded-lg bg-gray-600 px-4 py-2 font-bold text-white"
        >
          ← トップへ戻る
        </Link>

        <h1 className="mt-6 mb-4 text-3xl font-bold">
          🩸 出血
        </h1>

        <div className="mb-6 rounded-lg border-l-4 border-red-600 bg-red-100 p-4">
          <p className="font-bold text-red-700 mb-2">
            出血が多い・止まらない場合は119番通報して<br/>
            指示を仰いでください
          </p>

          <a
            href="tel:119" 
            className="rounded-lg bg-red-600 px-4 py-2 text-lg font-bold text-white shadow-lg"
          >
            １１９にTEL
          </a>
        </div>

        <div className="space-y-6">
          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              まず安全を確認
            </p>

            <img src={step1} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
                手袋・ビニール袋を使う
            </p>

            <img src={step2} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              清潔な布を当てる
            </p>

            <img src={step3} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              傷口を強く押さえる
            </p>

            <img src={step4} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              しみても外さず重ねる
            </p>

            <img src={step5} className="text-center text-xl font-bold mx-auto"></img>
          </section>
        </div>

        <div className="mt-6 rounded-lg bg-yellow-100 p-4">
          <p className="text-sm font-bold text-yellow-800">
            注意：出血が多い、顔色が悪い、冷や汗、ぐったりしている場合はすぐに119番通報してください。
          </p>
        </div>
      </div>
    </main>
  );
}