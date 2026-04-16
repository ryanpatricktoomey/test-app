import { lessonData } from "@/lib/lesson-data";
import { supabase } from "@/lib/supabase";
import PollBlock from "@/components/lesson/PollBlock";
import TextResponseBlock from "@/components/lesson/TextResponseBlock";
import TwoColTable from "@/components/lesson/TwoColTable";

type ResponseRow = {
  id: string;
  lesson_slug: string;
  block_type: string;
  category: string | null;
  answer_type: string;
  answer_value: string;
  created_at: string;
};

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = lessonData[slug as keyof typeof lessonData];

  if (!lesson) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-900">
            Lesson not found
          </h1>
        </div>
      </main>
    );
  }

  const { data } = await supabase
    .from("responses")
    .select("*")
    .eq("lesson_slug", slug)
    .order("created_at", { ascending: false });

  const responses: ResponseRow[] = data || [];

  const pollResponses = responses.filter(
    (row) => row.block_type === "poll_driver_style"
  );

  const habitResponses = responses.filter(
    (row) => row.block_type === "habit_share"
  );

  const problemResponses = responses.filter(
    (row) => row.block_type === "problem_story"
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm text-slate-500">{lesson.dateLabel}</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">
            {lesson.title}
          </h1>
          <p className="mt-2 text-lg text-slate-600">{lesson.subtitle}</p>

          <div className="mt-6 space-y-4">
            {lesson.intro.map((paragraph) => (
              <p key={paragraph} className="leading-7 text-slate-700">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {lesson.focus.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <PollBlock
            lessonSlug={lesson.slug}
            blockType="poll_driver_style"
            prompt="What kind of driver do you feel like you are?"
            options={[
              { label: "Aggressive but skilled", value: "Aggressive but skilled" },
              { label: "Pretty defensive", value: "Pretty defensive" },
              { label: "Calm and careful", value: "Calm and careful" },
              { label: "Impatient in traffic", value: "Impatient in traffic" },
              { label: "Not confident yet", value: "Not confident yet" },
              { label: "I don’t drive", value: "I don’t drive" },
            ]}
            responses={pollResponses}
          />
        </section>

        <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            🚘 꼭 알아야 할 운전 동사들
          </h2>
          <p className="leading-7 text-slate-700">
            운전에 대해 말할 때 꼭 알아야 할 기본 표현들이에요.
          </p>

          <TwoColTable
            rows={[
              ["use turn signals / turn on my blinkers", "깜빡이를 켜다"],
              ["step on the gas", "액셀을 밟다"],
              ["step on the brakes", "브레이크를 밟다"],
              ["check my mirrors", "사이드미러/백미러를 확인하다"],
              ["honk the horn", "클락션을 누르다"],
              ["start the car", "시동을 걸다"],
              ["turn on the wipers / lights", "와이퍼/라이트를 켜다"],
              ["shift gears", "기어를 바꾸다"],
              ["put it in Park / Reverse / Neutral / Drive", "P,R,N,D에 넣다"],
              ["let someone in", "끼어들게 해 주다 / 양보하다"],
              ["pull over", "차를 길가에 세우다"],
              ["merge", "끼어들다 / 합류하다"],
              ["yield", "양보하다"],
              ["reverse", "후진하다"],
              ["accelerate", "속도를 올리다"],
            ]}
          />
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <TextResponseBlock
            lessonSlug={lesson.slug}
            blockType="habit_share"
            title="✍️ Share Your Driving Habits"
            prompt="Write one sentence about your driving habits."
            tabs={["Good habit", "Bad habit", "Driving style"]}
            placeholder="Example: I always make sure to check my mirrors before changing lanes."
            responses={habitResponses}
          />
        </section>

        <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            🚨 사고 & 고장 관련 표현
          </h2>
          <p className="leading-7 text-slate-700">
            이런 표현들을 쓸 일이 없길 바라지만요...
          </p>

          <TwoColTable
            rows={[
              ["The battery died.", "배터리가 방전됐어요"],
              ["I got a flat tire.", "타이어 펑크 났어요"],
              ["I got into a fender bender.", "접촉사고 났어요"],
              ["I hit the curb.", "연석에 부딪혔어요"],
              ["I backed into a pole.", "후진하다가 기둥에 박았어요"],
              ["The car won’t start.", "차가 시동이 안 걸려요"],
              ["Get towed", "견인되다"],
            ]}
          />

          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-slate-700">
            <p className="font-semibold text-rose-700">
              ⚠️ “Make an accident”은 절대 쓰지 마세요!
            </p>
            <p className="mt-2">❌ I made an accident.</p>
            <p>❌ I did an accident.</p>
            <p className="mt-2">✅ I was in an accident.</p>
            <p>✅ I caused the accident.</p>
            <p>✅ There was an accident.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <TextResponseBlock
            lessonSlug={lesson.slug}
            blockType="problem_story"
            title="📝 Real Driving Story / Problem Board"
            prompt="Write one short sentence about an accident, car problem, or bad habit."
            tabs={["Accident", "Car trouble", "Habit"]}
            placeholder="Example: My car broke down on the way to work last winter."
            responses={problemResponses}
          />
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            🎯 Speaking Mission
          </h2>
          <p className="mt-4 leading-7 text-slate-700">Best Driver?</p>
          <p className="mt-3 leading-7 text-slate-700">
            운전을 잘하는 편인가요? 아래 질문들을 생각해 보고, 운전에 대해
            마음껏 이야기할 준비를 해보세요.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
            <li>운전 습관 중 자랑할 만한 점은 뭐예요?</li>
            <li>고쳐야 할 나쁜 습관은요?</li>
            <li>자신의 운전 스타일을 보여주는 실제 경험도 함께 이야기해 보세요.</li>
            <li>운전을 안 한다면, 이유가 뭔가요?</li>
            <li>아니면 주변에 운전 스타일이 특이한 사람이 있나요?</li>
          </ol>
        </section>
      </div>
    </main>
  );
}