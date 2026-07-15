import { Link } from "react-router-dom";

import step1 from "../assets/aed/step1.png";
import step2 from "../assets/aed/step2.png";
import step3 from "../assets/aed/step3.png";
import step4 from "../assets/aed/step4.png";
import step5 from "../assets/aed/step5.png";
import step6 from "../assets/aed/step6.png";

export default function AED() {
  return (
    <main className="min-h-screen bg-slate-100 p-5">
      <div className="mx-auto max-w-md">
        <Link
          to="/guide/unconscious"
          className="inline-block rounded-lg bg-gray-600 px-4 py-2 font-bold text-white"
        >
          ← 戻る
        </Link>

        <h1 className="mt-6 mb-6 text-3xl font-bold">
          🫀 AED操作方法
        </h1>

        <div className="space-y-6">
            <section className="rounded-lg bg-white p-4 shadow">
                <p className="text-center text-xl font-bold">
                サンプルサンプル
                </p>
                <img src={step1} className="text-center text-xl font-bold mx-auto"></img>
            </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step2} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step3} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step4} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step5} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step6} className="text-center text-xl font-bold mx-auto"></img>
          </section>
        </div>
      </div>
    </main>
  );
}

