import Section from "@/components/site/Section";
import { staffVoices } from "@/app/data/staff";

export default function StaffVoices() {
  if (!staffVoices.length) {
    return null;
  }

  const splitFirstSentence = (text: string) => {
    const [first, ...rest] = text.split("。");
    const restText = rest.join("。").trim();
    return {
      first: first ? `${first}。` : text,
      rest: restText ? ` ${restText}` : "",
    };
  };

  return (
    <Section
      eyebrow="Voices"
      title="利用者からの声"
      lead="日々の関わりの中でいただいた声をご紹介します。"
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {staffVoices.map((voice) => (
          (() => {
            const { first, rest } = splitFirstSentence(voice.body);
            return (
          <div
            key={voice.title}
            className="bg-sage-50/70 rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)] border-l-4 border-sage-300 min-h-[180px] flex flex-col"
          >
            <h3>{voice.title}</h3>
            <p className="mt-2 text-xs text-sage-700">
              <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-2.5 py-1">
                {voice.from}
              </span>
            </p>
            <p className="mt-4 text-sm text-slate-600">
              <span className="font-semibold text-slate-700">{first}</span>
              {rest}
            </p>
          </div>
            );
          })()
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-sm text-slate-600">
          同じようなお悩みや不安がありましたら、どうぞお気軽にご相談ください。
        </p>
        <a
          href="/contact"
          className="inline-flex items-center justify-center rounded-lg border border-sage-200 bg-white px-4 py-2 text-sm font-medium text-sage-700 hover:text-sage-800"
        >
          相談する
        </a>
      </div>
    </Section>
  );
}
