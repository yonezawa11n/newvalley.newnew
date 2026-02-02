import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";

export default function ContactPage() {
  return (
    <main className="bg-sage-50">
      <PageHero
        eyebrow="Contact"
        title="お問い合わせ"
        lead="見学・利用相談・採用に関するご質問など、お気軽にご相談ください。"
        image="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80"
        imageAlt="落ち着いた相談スペース"
      />

      <Section
        eyebrow="Inquiry"
        title="フォームでのご相談"
        lead="内容を確認のうえ、担当者より2営業日以内にご連絡いたします。"
        className="bg-white"
      >
        <form className="grid gap-6 max-w-2xl">
          {/* TODO: 送信先のエンドポイントを実装して差し替え */}
          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="name">
              お名前
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="rounded-lg border border-sage-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage-300"
              placeholder="例：北野 花"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="email">
              メールアドレス
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="rounded-lg border border-sage-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage-300"
              placeholder="example@kitanoniwa.or.jp"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="type">
              ご相談内容
            </label>
            <select
              id="type"
              name="type"
              className="rounded-lg border border-sage-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage-300"
              defaultValue=""
            >
              <option value="" disabled>
                選択してください
              </option>
              <option value="visit">見学・利用相談</option>
              <option value="service">サービス内容について</option>
              <option value="recruit">採用について</option>
              <option value="other">その他</option>
            </select>
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="message">
              メッセージ
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              className="rounded-lg border border-sage-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage-300"
              placeholder="ご相談内容をご記入ください"
            />
          </div>
          <button
            type="submit"
            className="justify-self-start px-6 py-3 rounded-lg bg-sage-600 text-white text-sm font-semibold hover:bg-sage-700 transition-colors"
          >
            送信する
          </button>
        </form>
      </Section>

      <Section
        eyebrow="Access"
        title="お電話でのご相談"
        lead="受付時間内にお気軽にお電話ください。"
        className="bg-sage-50"
      >
        <div className="bg-white rounded-xl p-6 md:p-8 shadow-[0_1px_8px_rgba(0,0,0,0.05)] max-w-xl">
          <h3>株式会社NewValley 相談窓口</h3>
          <p className="mt-3 text-sm text-slate-600">Tel: 046-206-7238</p>
          <p className="mt-1 text-sm text-slate-600">Fax: 046-206-7239</p>
          <p className="mt-1 text-sm text-slate-600">
            〒242-0024 神奈川県大和市福田5523-1
          </p>
          <p className="mt-2 text-sm text-slate-600">受付時間: 9:00 - 17:00</p>
        </div>
      </Section>
    </main>
  );
}
