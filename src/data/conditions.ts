export interface DisorderQuestion {
  text: string;
  type: 'normal' | 'reverse';
}

export interface DisorderQuizConfig {
  questions: DisorderQuestion[];
  lowMax: number;
  midMax: number;
  lowMessage: string;
  midMessage: string;
  highMessage: string;
}

export interface MythVsReality {
  myth: string;
  reality: string;
}

export interface ConditionItem {
  slug: string;
  name: string;
  summary: string;
  overview: string;
  commonSigns: string[];
  mythsVsReality: MythVsReality[];
  strengths: string;
  coping: string;
  whenToSeekHelp: string;
  relatedSlugs: string[];
  quizTitle: string;
  quizIntro: string;
  quiz: DisorderQuizConfig;
}

const STANDARD_20_BANDS = {
  lowMax: 40,
  midMax: 70,
};

export const CONDITIONS: ConditionItem[] = [
  {
    slug: 'adhd',
    name: 'ADHD',
    summary: 'Attention, impulse control, activity levels, hyperfocus, and everyday coping tools.',
    overview:
      'Attention-Deficit/Hyperactivity Disorder (ADHD) is a neurodevelopmental pattern affecting executive function—the brain’s ability to regulate attention, initiate tasks, track time, and manage impulses. Rather than a simple lack of attention, ADHD often involves inconsistent attention: struggling to focus on routine tasks while becoming deeply absorbed in high-interest activities.',
    commonSigns: [
      'Starting multiple projects or chores and losing momentum before finishing them.',
      'Time blindness—underestimating how long tasks take or losing track of hours during engaging work.',
      'Mental restlessness, fidgeting, or feeling internally driven even while sitting still.',
      'Misplacing everyday essentials like keys, phones, or paperwork.',
      'Difficulty initiating low-stimulation tasks until a last-minute deadline creates urgency.',
    ],
    mythsVsReality: [
      {
        myth: 'ADHD just means someone is lazy or not trying hard enough.',
        reality: 'ADHD stems from differences in brain dopamine and executive-function regulation, not a lack of effort or willpower.',
      },
      {
        myth: 'People with ADHD can never focus on anything.',
        reality: 'Many people experience intense "hyperfocus" on compelling tasks while struggling to direct attention toward mundane ones.',
      },
    ],
    strengths:
      'Creativity, rapid idea generation, lateral problem-solving, curiosity, adaptability under pressure, and deep immersion in meaningful projects.',
    coping:
      'Use external visual reminders, break large tasks into 10-minute starter steps, keep dedicated drop zones for daily items, build regular physical exercise into your day, and explore behavioral coaching or clinical options.',
    whenToSeekHelp:
      'Consider talking with a healthcare provider or psychologist if distractibility, forgetfulness, or restlessness consistently disrupts work, relationships, finances, or self-esteem.',
    relatedSlugs: ['generalized-anxiety-disorder', 'autism', 'depression'],
    quizTitle: 'ADHD Self-Reflection Quiz',
    quizIntro: 'Reflect on how attention, task switching, and restlessness have shown up for you lately.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with ADHD-related patterns. You fall into the lower range of people who experience these attention or focus-related challenges.',
      midMessage:
        'Your responses show a moderate alignment with ADHD-related patterns. You fall into the middle range of people who experience occasional distractibility, restlessness, or difficulty focusing.',
      highMessage:
        'Your responses reflect a strong alignment with ADHD-related patterns. You fall into the upper range of people who frequently experience distractibility, restlessness, or impulsivity.',
      questions: [
        { text: 'I often find it hard to stay focused on tasks unless they are very interesting to me.', type: 'normal' },
        { text: 'I sometimes start tasks but struggle to finish them.', type: 'normal' },
        { text: 'I often feel mentally scattered or pulled in many directions at once.', type: 'normal' },
        { text: 'I sometimes lose track of what I was doing, even in the middle of a task.', type: 'normal' },
        { text: 'I often get distracted by noises, people, or my own thoughts.', type: 'normal' },
        { text: 'I sometimes avoid tasks that require long periods of concentration.', type: 'normal' },
        { text: 'I often misplace items like keys, phones, or important papers.', type: 'normal' },
        { text: 'I sometimes act quickly without fully thinking things through.', type: 'normal' },
        { text: 'I often feel restless or find it hard to sit still for long.', type: 'normal' },
        { text: 'I sometimes interrupt others without meaning to.', type: 'normal' },
        { text: 'I often jump between ideas or activities rapidly.', type: 'normal' },
        { text: 'I sometimes struggle to organize tasks or manage time effectively.', type: 'normal' },
        { text: 'I often feel overwhelmed when I have multiple things to do.', type: 'normal' },
        { text: 'I sometimes rely on last-minute pressure to get things done.', type: 'normal' },
        { text: 'I usually find it easy to stay focused on tasks I need to complete.', type: 'reverse' },
        { text: 'I generally feel organized and able to manage my responsibilities well.', type: 'reverse' },
        { text: 'I typically remember appointments, plans, and important tasks.', type: 'reverse' },
        { text: 'I usually think things through before acting.', type: 'reverse' },
        { text: 'I generally feel calm and able to sit still when needed.', type: 'reverse' },
        { text: 'I usually stay engaged during conversations or meetings.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'agoraphobia',
    name: 'Agoraphobia',
    summary: 'Fear or avoidance of places or situations where escape or help feels hard.',
    overview:
      'Agoraphobia is an anxiety condition marked by intense fear or avoidance of environments where leaving quickly or finding help feels difficult if panic or physical distress strikes. It commonly involves crowds, checkout lines, public transit, bridges, enclosed venues, or being outside home alone.',
    commonSigns: [
      'Feeling rising tension or dread before leaving home or entering busy public venues.',
      'Scanning rooms, stores, or transit for exits and quick ways out.',
      'Relying on a trusted companion to run errands or attend appointments.',
      'Gradually shrinking daily travel to a small "safe zone" of familiar routes.',
      'Physical anxiety symptoms—racing heart, dizziness, or shortness of breath—in open or crowded spaces.',
    ],
    mythsVsReality: [
      {
        myth: 'Agoraphobia simply means being afraid of open outdoor spaces.',
        reality: 'The core fear is feeling trapped, helpless, or unable to escape if panic or embarrassing symptoms occur—whether in crowds, lines, transit, or wide-open areas.',
      },
      {
        myth: 'People with agoraphobia never leave their house.',
        reality: 'Many people go to work or run errands while enduring high distress, relying on strict routines, exit planning, or safe companions.',
      },
    ],
    strengths:
      'Strong awareness of personal comfort thresholds, careful preparation skills, and capacity to build lasting confidence through steady, incremental practice.',
    coping:
      'Practice gradual step-by-step exposure to mildly uncomfortable outings, use slow paced breathing and sensory grounding, reduce safety-checking rituals gradually, and work with a cognitive-behavioral therapist.',
    whenToSeekHelp:
      'Seek support from a mental health clinician if fear of leaving home or entering public places restricts your work, medical care, errands, or social life.',
    relatedSlugs: ['generalized-anxiety-disorder', 'social-anxiety-disorder', 'ptsd'],
    quizTitle: 'Agoraphobia Self-Reflection Quiz',
    quizIntro: 'Notice how often avoidance or worry around leaving familiar spaces has shaped your week.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with agoraphobia-related avoidance or anxiety patterns right now.',
      midMessage:
        'Your responses show moderate alignment with agoraphobia-related patterns, suggesting occasional hesitation or discomfort in unfamiliar or crowded settings.',
      highMessage:
        'Your responses reflect strong alignment with agoraphobia-related patterns, indicating frequent worry or avoidance around leaving home or certain environments.',
      questions: [
        { text: 'I often feel anxious or uneasy when I am away from home or familiar places.', type: 'normal' },
        { text: 'I sometimes avoid crowded places like stores, lines, or busy venues.', type: 'normal' },
        { text: 'I often plan exits or ways to leave quickly when I go somewhere new.', type: 'normal' },
        { text: 'I sometimes feel nervous using public transit, buses, or rideshare alone.', type: 'normal' },
        { text: 'I often worry that I might feel panicky or unwell in public with no easy help.', type: 'normal' },
        { text: 'I sometimes delay errands or outings because going out feels too stressful.', type: 'normal' },
        { text: 'I often prefer having a trusted person with me when going into busy or open spaces.', type: 'normal' },
        { text: 'I sometimes feel tense in wide-open areas or enclosed spaces with limited exits.', type: 'normal' },
        { text: 'I often check ahead to see how crowded a place might be before visiting.', type: 'normal' },
        { text: 'I sometimes experience physical tension, dizziness, or racing thoughts when leaving home.', type: 'normal' },
        { text: 'I often shrink my daily routines to places that feel safe and predictable.', type: 'normal' },
        { text: 'I sometimes feel relief only after returning home from an outing.', type: 'normal' },
        { text: 'I often anticipate trouble or discomfort well before an outing begins.', type: 'normal' },
        { text: 'I sometimes turn down plans because getting there or staying feels overwhelming.', type: 'normal' },
        { text: 'I usually feel comfortable going out on errands or appointments by myself.', type: 'reverse' },
        { text: 'I generally feel calm in crowded or busy public spaces.', type: 'reverse' },
        { text: 'I rarely feel the need to avoid places just because leaving might feel hard.', type: 'reverse' },
        { text: 'I typically handle unexpected crowds or delays without panic.', type: 'reverse' },
        { text: 'I feel confident traveling outside my immediate neighborhood alone.', type: 'reverse' },
        { text: 'My daily outings are rarely shaped by fear of being stuck or overwhelmed.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'alcoholism',
    name: 'Alcoholism',
    summary: 'Patterns of alcohol use, cravings, daily impact, and supportive recovery options.',
    overview:
      'Alcohol Use Disorder (commonly referred to as alcoholism) is a medical condition characterized by difficulty moderating or stopping alcohol consumption despite negative effects on health, sleep, work, or relationships. It exists on a spectrum from mild to severe and often builds gradually as tolerance increases.',
    commonSigns: [
      'Frequently drinking more or staying out longer than intended.',
      'Strong urges or mental preoccupation with having a drink to unwind or cope with stress.',
      'Needing larger amounts of alcohol over time to feel the same relaxation or buzz.',
      'Morning fatigue, disrupted sleep, irritability, or regret following drinking.',
      'Repeatedly trying to cut back or set rules around drinking without lasting success.',
    ],
    mythsVsReality: [
      {
        myth: 'Someone only has an alcohol problem if they drink every morning or lose their job.',
        reality: 'Many people maintain jobs and routines while experiencing significant health, sleep, mood, and relationship strain from alcohol use.',
      },
      {
        myth: 'Quitting or cutting back is purely a matter of willpower.',
        reality: 'Chronic alcohol use alters brain reward and stress pathways; medical support, counseling, and peer groups dramatically improve long-term success.',
      },
    ],
    strengths:
      'Self-honesty when taking inventory of habits, resilience when rebuilding routines, and strong capacity for change with structured support.',
    coping:
      'Track high-risk times and emotional triggers, keep alcohol out of the house during reset periods, substitute alcohol-free evening rituals, and connect with support groups or a physician.',
    whenToSeekHelp:
      'Consult a healthcare professional if cutting back feels difficult, drinking causes relationship or health issues, or stopping causes shakiness, sweating, or severe anxiety (alcohol withdrawal can require medical supervision).',
    relatedSlugs: ['depression', 'generalized-anxiety-disorder', 'ptsd'],
    quizTitle: 'Alcohol Use Self-Reflection Quiz',
    quizIntro: 'Check in on how drinking habits, urges, or recovery after drinking have felt recently.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with alcohol-dependence or loss-of-control patterns right now.',
      midMessage:
        'Your responses show moderate alignment with alcohol-use patterns that may occasionally affect sleep, energy, or plans.',
      highMessage:
        'Your responses reflect strong alignment with problematic alcohol-use patterns. Consider speaking with a doctor or support resource for guidance.',
      questions: [
        { text: 'I sometimes end up drinking more or for longer than I originally planned.', type: 'normal' },
        { text: 'I often think about or look forward to having a drink to unwind.', type: 'normal' },
        { text: 'I sometimes find it hard to cut back or take a break from drinking.', type: 'normal' },
        { text: 'I often feel sluggish, irritable, or foggy the day after drinking.', type: 'normal' },
        { text: 'I sometimes use alcohol to cope with stress, boredom, or difficult moods.', type: 'normal' },
        { text: 'I often need more alcohol than I used to in order to feel the same effect.', type: 'normal' },
        { text: 'I sometimes feel restless, edgy, or uneasy when I do not drink.', type: 'normal' },
        { text: 'I often spend noticeable time drinking or recovering from its effects.', type: 'normal' },
        { text: 'I sometimes hide or downplay how much I drink around others.', type: 'normal' },
        { text: 'I often let drinking interfere with sleep quality or morning energy.', type: 'normal' },
        { text: 'I sometimes put off chores, work, or commitments because of drinking.', type: 'normal' },
        { text: 'I often feel regret or frustration about my drinking habits.', type: 'normal' },
        { text: 'I sometimes drink even when I know it may cause tension at home or work.', type: 'normal' },
        { text: 'I often find strong urges or cravings hard to brush off.', type: 'normal' },
        { text: 'I can easily set a limit before drinking and stick to it.', type: 'reverse' },
        { text: 'I frequently go weeks at a time without drinking without missing it.', type: 'reverse' },
        { text: 'Alcohol rarely affects my sleep, schedule, or responsibilities.', type: 'reverse' },
        { text: 'I do not rely on alcohol to handle stress or uncomfortable feelings.', type: 'reverse' },
        { text: 'Others close to me rarely express concern about my drinking.', type: 'reverse' },
        { text: 'I feel completely in control of when and why I choose to drink.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'anorexia',
    name: 'Anorexia',
    summary: 'Restrictive eating patterns, body image distress, and supportive care pathways.',
    overview:
      'Anorexia nervosa is an eating disorder characterized by persistent restriction of energy intake relative to bodily needs, intense fear of weight gain, and distorted perception of body weight or shape. It affects both physical health and mental focus, often trapping a person in rigid food rules.',
    commonSigns: [
      'Skipping meals, shrinking portions, or following strict lists of "safe" versus "forbidden" foods.',
      'Persistent preoccupation with calories, body weight, mirror checking, or nutrition labels.',
      'Intense guilt, panic, or distress after eating normal amounts of food.',
      'Physical signs of under-fueling such as feeling cold easily, dizziness, fatigue, or poor concentration.',
      'Avoiding restaurants, family meals, or social events centered around food.',
    ],
    mythsVsReality: [
      {
        myth: 'You can tell whether someone has anorexia just by looking at their body size.',
        reality: 'Severe nutritional restriction and medical risk occur across many body weights; physical appearance alone never rules out an eating disorder.',
      },
      {
        myth: 'Anorexia is just about vanity or wanting to look thin.',
        reality: 'Food restriction often functions as a way to cope with anxiety, perfectionism, or a need for emotional control.',
      },
    ],
    strengths:
      'High discipline, persistence, and attention to detail that can be channeled toward sustainable nourishment and whole-body recovery.',
    coping:
      'Follow structured, regular meal times rather than relying on hunger cues alone while recovering, limit scale and mirror checking, stay connected with supportive people, and work with an eating-disorder specialist and physician.',
    whenToSeekHelp:
      'Reach out promptly to a physician or eating-disorder specialist if food restriction, fear of weight gain, dizziness, fainting, or missed periods are occurring—early medical and nutritional care protects long-term health.',
    relatedSlugs: ['bulimia', 'ocd', 'generalized-anxiety-disorder'],
    quizTitle: 'Anorexia & Eating Patterns Reflection',
    quizIntro: 'Reflect gently on food restriction, preoccupation with weight, and physical energy.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with restrictive eating or intense weight-preoccupation patterns right now.',
      midMessage:
        'Your responses show moderate alignment with food restriction or body-image pressure. Gentle check-ins and balanced nourishment matter.',
      highMessage:
        'Your responses reflect strong alignment with restrictive eating and body-image distress. Reaching out to a doctor or specialist can help you get safe support.',
      questions: [
        { text: 'I often restrict how much I eat even when my body feels hungry.', type: 'normal' },
        { text: 'I sometimes feel intense fear about gaining weight or body size changes.', type: 'normal' },
        { text: 'I often think about calories, food rules, or body weight throughout the day.', type: 'normal' },
        { text: 'I sometimes skip meals or shrink portions to feel a sense of control.', type: 'normal' },
        { text: 'I often feel guilty or anxious after eating normal meals or snacks.', type: 'normal' },
        { text: 'I sometimes see myself as heavier than other people say I look.', type: 'normal' },
        { text: 'I often judge my self-worth heavily by my weight or shape.', type: 'normal' },
        { text: 'I sometimes feel cold, dizzy, or drained from eating too little.', type: 'normal' },
        { text: 'I often avoid eating with others or turn down shared meals.', type: 'normal' },
        { text: 'I sometimes keep rigid rules about which foods are allowed or off-limits.', type: 'normal' },
        { text: 'I often check my body, mirror, or scale repeatedly for reassurance.', type: 'normal' },
        { text: 'I sometimes push through fatigue or exercise despite low food intake.', type: 'normal' },
        { text: 'I often feel uncomfortable letting others see me eat a full meal.', type: 'normal' },
        { text: 'I sometimes brush off physical signs that I am under-fueled.', type: 'normal' },
        { text: 'I usually eat regular, satisfying meals without guilt.', type: 'reverse' },
        { text: 'My mood and self-worth rarely depend on my weight or appearance.', type: 'reverse' },
        { text: 'I generally feel comfortable eating a wide variety of foods.', type: 'reverse' },
        { text: 'I listen to hunger and fullness cues without strict food rules.', type: 'reverse' },
        { text: 'I feel steady physical energy from eating consistently each day.', type: 'reverse' },
        { text: 'My body image feels realistic and fair most of the time.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'autism',
    name: 'Autism',
    summary: 'Neurodevelopmental differences in communication, sensory processing, and routines.',
    overview:
      'Autism Spectrum Condition is a lifelong neurodevelopmental difference in how the brain processes sensory information, social communication, patterns, and change. Autistic people experience a wide range of support needs, strengths, and sensory profiles.',
    commonSigns: [
      'Heightened or reduced sensitivity to noise, bright lights, crowds, clothing textures, or food sensations.',
      'Strong preference for predictable routines, clear expectations, and advance notice before plans change.',
      'Deep, sustained focus on specialized interests or hobbies.',
      'Preference for direct, literal communication and feeling drained by small talk or unspoken social rules.',
      'Needing quiet recovery time after socializing or "masking" natural behaviors to fit in.',
    ],
    mythsVsReality: [
      {
        myth: 'Autistic people lack empathy or do not want social connection.',
        reality: 'Many autistic people feel deep empathy and value meaningful relationships, though they may express care differently or prefer smaller, lower-sensory interactions.',
      },
      {
        myth: 'Autism is only identified in early childhood.',
        reality: 'Many adults—especially those who learned to mask social differences—recognize autistic traits later in life.',
      },
    ],
    strengths:
      'Strong pattern recognition, deep expertise in areas of interest, honesty and directness, loyalty, and noticing fine details others overlook.',
    coping:
      'Use noise-canceling headphones or sensory breaks in busy settings, keep predictable daily anchors, ask for clear written expectations when helpful, and schedule decompression time after social demands.',
    whenToSeekHelp:
      'Consider consulting a neurodiversity-affirming psychologist or specialist if sensory overload, social exhaustion ("autistic burnout"), or communication friction makes daily life or work difficult.',
    relatedSlugs: ['adhd', 'social-anxiety-disorder', 'ocd'],
    quizTitle: 'Autism Self-Reflection Quiz',
    quizIntro: 'Explore how sensory sensitivity, social energy, and routine preferences show up in daily life.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with autistic sensory, routine, or social-processing patterns.',
      midMessage:
        'Your responses show moderate alignment with autistic traits such as sensory sensitivity, preference for structure, or focused interests.',
      highMessage:
        'Your responses reflect strong alignment with autistic traits across sensory input, routines, and communication style.',
      questions: [
        { text: 'I often feel overwhelmed by loud noises, bright lights, or busy environments.', type: 'normal' },
        { text: 'I sometimes feel upset or thrown off when daily plans change unexpectedly.', type: 'normal' },
        { text: 'I often prefer clear, direct communication over hints or reading between the lines.', type: 'normal' },
        { text: 'I sometimes get deeply absorbed in specific topics or interests for hours.', type: 'normal' },
        { text: 'I often need quiet alone time to recharge after socializing.', type: 'normal' },
        { text: 'I sometimes notice small details, patterns, or sounds that others miss.', type: 'normal' },
        { text: 'I often find small talk or unspoken social rules tiring or confusing.', type: 'normal' },
        { text: 'I sometimes like doing things in the exact same order or routine.', type: 'normal' },
        { text: 'I often feel bothered by certain clothing textures, tags, or food sensations.', type: 'normal' },
        { text: 'I sometimes rehearse what to say before starting a conversation or phone call.', type: 'normal' },
        { text: 'I often mask or force eye contact or expressions to fit in with others.', type: 'normal' },
        { text: 'I sometimes feel drained even after pleasant social gatherings.', type: 'normal' },
        { text: 'I often prefer knowing exact expectations ahead of time.', type: 'normal' },
        { text: 'I sometimes use repetitive movement or fidgeting to stay calm or focused.', type: 'normal' },
        { text: 'I usually adapt effortlessly to sudden schedule changes.', type: 'reverse' },
        { text: 'I generally find noisy, crowded spaces easy to tune out.', type: 'reverse' },
        { text: 'Casual socializing and small talk usually feel natural and energizing to me.', type: 'reverse' },
        { text: 'I rarely feel bothered by clothing fabrics, tags, or everyday textures.', type: 'reverse' },
        { text: 'I typically pick up on subtle social cues without extra effort.', type: 'reverse' },
        { text: 'I seldom need recovery time after spending hours around groups of people.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'bipolar-disorder',
    name: 'Bipolar Disorder',
    summary: 'Shifts in mood, energy, sleep, and activity levels over time.',
    overview:
      'Bipolar disorder involves distinct shifts in mood, energy, sleep need, and activity levels that go beyond ordinary day-to-day ups and downs. It includes episodes of elevated, energized, or irritable mood (mania or hypomania) alongside periods of depression.',
    commonSigns: [
      'Stretches of unusually high energy, drive, or restlessness paired with needing much less sleep.',
      'Racing thoughts, rapid speech, or jumping quickly between ambitious ideas and projects.',
      'Impulsive spending, risk-taking, or major commitments during high-energy periods.',
      'Noticeable irritability, agitation, or feeling "wired" and unable to slow down.',
      'Depressive episodes marked by deep fatigue, low mood, and withdrawal.',
    ],
    mythsVsReality: [
      {
        myth: 'Bipolar disorder means changing your mind or mood every few minutes.',
        reality: 'Bipolar mood episodes typically last days, weeks, or longer and involve sustained changes in sleep, energy, and behavior—not brief moment-to-moment irritation.',
      },
      {
        myth: 'Elevated moods are always joyful or productive.',
        reality: 'Hypomania and mania can bring intense agitation, poor sleep, strained relationships, and exhausting crashes afterward.',
      },
    ],
    strengths:
      'High creative drive and insight during balanced periods, strong pattern awareness when tracking early mood shifts, and resilience.',
    coping:
      'Protect a strict, consistent sleep-wake schedule, track daily mood and sleep hours in a simple log, avoid irregular all-nighters or substance triggers, and partner closely with a psychiatrist or clinician.',
    whenToSeekHelp:
      'Consult a physician or psychiatrist if you experience multi-day periods of decreased need for sleep with high energy, impulsive decisions, or severe mood swings between highs and lows.',
    relatedSlugs: ['depression', 'schizoaffective-disorder', 'adhd'],
    quizTitle: 'Bipolar Mood & Energy Reflection',
    quizIntro: 'Reflect on noticeable swings in energy, sleep need, and mood over recent weeks.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with pronounced mood-and-energy swing patterns right now.',
      midMessage:
        'Your responses show moderate alignment with fluctuating mood or energy levels. Tracking sleep and mood over time can give clearer context.',
      highMessage:
        'Your responses reflect strong alignment with noticeable shifts between high energy/drive and low mood. Sharing these patterns with a healthcare provider is a helpful step.',
      questions: [
        { text: 'I sometimes go through periods where I feel unusually energetic and wired.', type: 'normal' },
        { text: 'I sometimes sleep very little yet still feel full of energy for days at a time.', type: 'normal' },
        { text: 'I often experience clear swings between high drive and heavy low moods.', type: 'normal' },
        { text: 'I sometimes talk faster than usual or feel like thoughts are racing ahead.', type: 'normal' },
        { text: 'I sometimes take on too many projects or make bold impulses during high-energy stretches.', type: 'normal' },
        { text: 'I sometimes feel noticeably irritable, keyed up, or impatient during high-energy days.', type: 'normal' },
        { text: 'I sometimes spend money or commit to plans impulsively when my mood is up.', type: 'normal' },
        { text: 'I sometimes crash into deep fatigue or low spirits after a stretch of high activity.', type: 'normal' },
        { text: 'I sometimes feel unusually confident or unstoppable compared to my normal baseline.', type: 'normal' },
        { text: 'I sometimes find it hard to slow down my mind even at bedtime.', type: 'normal' },
        { text: 'I often notice my mood shifting more dramatically than everyday ups and downs.', type: 'normal' },
        { text: 'I sometimes feel easily distracted by everything around me during upbeat stretches.', type: 'normal' },
        { text: 'I sometimes swing from feeling very social and talkative to completely withdrawn.', type: 'normal' },
        { text: 'I sometimes feel like my internal pace is running way faster than normal.', type: 'normal' },
        { text: 'My mood and energy levels stay fairly steady from week to week.', type: 'reverse' },
        { text: 'I usually need my normal amount of sleep to feel rested and alert.', type: 'reverse' },
        { text: 'My thoughts typically move at a steady, manageable pace.', type: 'reverse' },
        { text: 'I rarely experience stretches of unusually high energy followed by a steep drop.', type: 'reverse' },
        { text: 'My spending and commitments stay consistent regardless of my mood.', type: 'reverse' },
        { text: 'I generally feel emotionally even-keeled most of the time.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'borderline-personality-disorder',
    name: 'Borderline Personality Disorder',
    summary: 'Emotional intensity, relationship patterns, and grounding and regulation skills.',
    overview:
      'Borderline Personality Disorder (BPD) involves heightened emotional sensitivity, rapid shifts in mood, intense fear of abandonment or rejection, and unstable self-image or relationships. Emotions rise faster, peak higher, and take longer to return to baseline.',
    commonSigns: [
      'Intense emotional reactions to perceived slights, distance, or changes in tone.',
      'Swinging quickly between feeling deeply connected to someone and feeling hurt or guarded.',
      'Chronic feelings of inner emptiness or uncertainty about personal identity and direction.',
      'Acting impulsively during moments of acute emotional pain or anger.',
      'Feeling mentally disconnected or spaced out under heavy interpersonal stress.',
    ],
    mythsVsReality: [
      {
        myth: 'BPD cannot improve over time.',
        reality: 'Research shows BPD has one of the strongest remission rates among personality conditions when treated with skills-based therapies like DBT.',
      },
      {
        myth: 'Intense reactions are intentional manipulation.',
        reality: 'Reactions are typically driven by acute emotional pain and panic around abandonment rather than calculated intent.',
      },
    ],
    strengths:
      'Deep emotional empathy, warmth, loyalty, and strong capacity to master practical distress-tolerance and communication skills.',
    coping:
      'Use cold water or sensory grounding (5-4-3-2-1) when emotions spike, pause before sending texts or making decisions during conflict, practice clear "I" statements, and explore Dialectical Behavior Therapy (DBT).',
    whenToSeekHelp:
      'Seek support from a therapist trained in DBT or emotion regulation if intense mood waves, relationship conflict, or urges to self-harm disrupt your safety or stability.',
    relatedSlugs: ['ptsd', 'bipolar-disorder', 'personality-disorder'],
    quizTitle: 'Emotional Intensity Reflection Quiz',
    quizIntro: 'Notice how strongly emotions surge and how quickly stress impacts your relationships or focus.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with intense emotional reactivity or relationship-instability patterns right now.',
      midMessage:
        'Your responses show moderate alignment with strong emotional waves or sensitivity to interpersonal stress.',
      highMessage:
        'Your responses reflect strong alignment with intense emotional swings and relationship distress. Grounding skills and structured support can help steady things.',
      questions: [
        { text: 'I often feel emotions very deeply and intensely, almost like turning up the volume.', type: 'normal' },
        { text: 'I sometimes feel strong worry about being rejected, ignored, or left behind.', type: 'normal' },
        { text: 'My view of myself, my goals, or my direction sometimes shifts sharply.', type: 'normal' },
        { text: 'My feelings toward someone close can shift quickly between closeness and frustration.', type: 'normal' },
        { text: 'I sometimes react strongly or impulsively when overwhelmed or hurt.', type: 'normal' },
        { text: 'I often feel a lingering sense of emptiness or disconnection inside.', type: 'normal' },
        { text: 'I sometimes struggle to calm down once an upset or anger wave starts.', type: 'normal' },
        { text: 'Small signs of distance or tone shifts in others sometimes trigger big distress.', type: 'normal' },
        { text: 'I sometimes do things in the heat of the moment that I regret later.', type: 'normal' },
        { text: 'I often feel emotionally exhausted after conflict or relationship tension.', type: 'normal' },
        { text: 'I sometimes feel unsure who I really am outside of other people’s reactions.', type: 'normal' },
        { text: 'I sometimes feel pulled between wanting closeness and feeling overwhelmed by it.', type: 'normal' },
        { text: 'I often find everyday setbacks harder to bounce back from emotionally.', type: 'normal' },
        { text: 'I sometimes feel mentally untethered or spaced out under heavy stress.', type: 'normal' },
        { text: 'I usually bounce back from emotional upsets fairly quickly.', type: 'reverse' },
        { text: 'My sense of self and personal values stay steady even during stress.', type: 'reverse' },
        { text: 'I generally handle distance or disagreement in relationships without panic.', type: 'reverse' },
        { text: 'I rarely act impulsively when I feel upset or frustrated.', type: 'reverse' },
        { text: 'I usually feel grounded and clear-headed even on hard days.', type: 'reverse' },
        { text: 'My close relationships feel steady and predictable most of the time.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'bulimia',
    name: 'Bulimia',
    summary: 'Cycles of binge eating and compensatory behaviors, plus support resources.',
    overview:
      'Bulimia nervosa involves recurring episodes of eating large quantities of food within a short window accompanied by a feeling of loss of control, followed by compensatory behaviors such as self-induced vomiting, fasting, laxative misuse, or compulsive exercise to prevent weight gain.',
    commonSigns: [
      'Swinging between strict daytime food restriction and evening or private binge episodes.',
      'Feeling unable to stop eating once an episode begins, even past physical fullness.',
      'Strong guilt, shame, or urges to "undo" a meal through purging, fasting, or excessive workouts.',
      'Eating in secret or hiding food wrappers due to embarrassment.',
      'Physical strain such as fatigue, dehydration, sore throat, or digestive discomfort.',
    ],
    mythsVsReality: [
      {
        myth: 'Bulimia only involves purging after meals.',
        reality: 'Compensatory behaviors also include extreme fasting, misuse of medications, or driven, punishing exercise.',
      },
      {
        myth: 'People with bulimia simply lack self-control around food.',
        reality: 'Binge episodes are biologically and psychologically triggered by prior food restriction and emotional stress—not a character flaw.',
      },
    ],
    strengths:
      'Courage to examine hidden stress loops honestly and rebuild a peaceful, steady relationship with nourishment.',
    coping:
      'Eat balanced meals and snacks every 3–4 hours to prevent extreme hunger rebound, pause 15 minutes with a grounding activity when an urge hits, remove trigger scales, and work with an eating-disorder therapist and doctor.',
    whenToSeekHelp:
      'Speak with a doctor or eating-disorder clinician if binge-and-compensate cycles occur regularly—purging and dehydration can quietly affect electrolytes, dental health, and heart rhythm.',
    relatedSlugs: ['anorexia', 'depression', 'generalized-anxiety-disorder'],
    quizTitle: 'Bulimia & Eating Cycle Reflection',
    quizIntro: 'Reflect on cycles of eating control, urges, and post-meal distress without judgment.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with binge-and-compensation eating cycle patterns right now.',
      midMessage:
        'Your responses show moderate alignment with episodes of overeating or post-meal guilt/compensation. Regular meals and support can help break the cycle.',
      highMessage:
        'Your responses reflect strong alignment with binge-eating and compensatory patterns. Reaching out to a healthcare professional or counselor can offer supportive care.',
      questions: [
        { text: 'I sometimes eat a large amount of food in a short time and feel unable to stop.', type: 'normal' },
        { text: 'I often feel a strong urge to make up for eating through exercise, fasting, or purging.', type: 'normal' },
        { text: 'I sometimes turn to food when feeling stressed, lonely, or emotionally drained.', type: 'normal' },
        { text: 'I often feel intense guilt, shame, or physical discomfort after overeating.', type: 'normal' },
        { text: 'I sometimes eat secretly or alone because I feel embarrassed about how much I eat.', type: 'normal' },
        { text: 'I often swing between strict food restriction and episodes of eating too much.', type: 'normal' },
        { text: 'I sometimes feel out of control around certain snack or comfort foods.', type: 'normal' },
        { text: 'I often worry that my eating habits are caught in a hard-to-break cycle.', type: 'normal' },
        { text: 'I sometimes push myself through hard workouts mainly to burn off what I ate.', type: 'normal' },
        { text: 'I often think about food, weight, or making up for meals after eating.', type: 'normal' },
        { text: 'I sometimes skip meals earlier in the day only to overeat later.', type: 'normal' },
        { text: 'I often feel bloated, sick, or miserable after eating past fullness.', type: 'normal' },
        { text: 'I sometimes hide food wrappers or evidence of eating episodes.', type: 'normal' },
        { text: 'I often feel frustrated with myself over repeated eating swings.', type: 'normal' },
        { text: 'I usually stop eating comfortably when I feel satisfied.', type: 'reverse' },
        { text: 'I rarely feel the urge to compensate or punish myself after a meal.', type: 'reverse' },
        { text: 'My eating habits stay steady regardless of stress or mood.', type: 'reverse' },
        { text: 'I generally feel calm and relaxed after eating with others.', type: 'reverse' },
        { text: 'I do not feel out of control around specific foods.', type: 'reverse' },
        { text: 'I feel peaceful and balanced in my day-to-day eating routine.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'depression',
    name: 'Depression',
    summary: 'Persistent low mood, loss of interest, low energy, and recovery strategies.',
    overview:
      'Major Depression goes beyond temporary sadness or a rough week. It is a persistent mood condition lasting two weeks or longer that dampens energy, motivation, sleep, concentration, and the ability to feel pleasure in everyday activities.',
    commonSigns: [
      'Persistent heaviness, emptiness, or flattened mood across most of the day.',
      'Loss of interest or enjoyment in hobbies, music, exercise, or social time.',
      'Physical exhaustion and feeling slowed down even after a full night in bed.',
      'Changes in sleep (sleeping too much or waking early) and shifts in appetite.',
      'Harsh self-criticism, guilt, or difficulty concentrating and making small decisions.',
    ],
    mythsVsReality: [
      {
        myth: 'Depression always looks like crying all day.',
        reality: 'Many people experience depression primarily as emotional numbness, exhaustion, irritability, and quiet withdrawal.',
      },
      {
        myth: 'You have to wait until you feel motivated before taking action.',
        reality: 'In depression, gentle action usually comes before motivation—small, low-friction habits gradually rebuild energy.',
      },
    ],
    strengths:
      'Emotional depth, empathy for others going through hard times, and quiet perseverance—every small step on heavy days counts.',
    coping:
      'Focus on "minimum viable" daily anchors (a 10-minute walk outdoors, regular meals, consistent wake time), stay lightly connected to one trusted person, reduce self-blame, and consult a clinician or therapist.',
    whenToSeekHelp:
      'Contact a healthcare provider or counselor if low mood, fatigue, or loss of interest lasts more than two weeks—and reach out immediately to crisis support (such as 988 in the U.S.) if thoughts of self-harm or hopelessness feel overwhelming.',
    relatedSlugs: ['seasonal-affective-disorder', 'bipolar-disorder', 'generalized-anxiety-disorder'],
    quizTitle: 'Depression Self-Reflection Quiz',
    quizIntro: 'Check in on your mood, motivation, and energy levels across the past couple of weeks.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with persistent low-mood or low-energy patterns right now.',
      midMessage:
        'Your responses show moderate alignment with low mood, fatigue, or reduced interest. Small daily steps and support can make a difference.',
      highMessage:
        'Your responses reflect strong alignment with depressive patterns such as ongoing low mood, low energy, or loss of enjoyment. Connecting with a clinician or trusted person is recommended.',
      questions: [
        { text: 'I often feel down, sad, heavy, or discouraged most days.', type: 'normal' },
        { text: 'I sometimes find less pleasure or interest in hobbies I normally enjoy.', type: 'normal' },
        { text: 'I often feel physically tired or low on energy even after resting.', type: 'normal' },
        { text: 'I sometimes struggle to get started on simple daily tasks.', type: 'normal' },
        { text: 'I often feel hopeless or pessimistic about how things will turn out.', type: 'normal' },
        { text: 'I sometimes sleep too much or wake up tired and unrefreshed.', type: 'normal' },
        { text: 'I often feel critical of myself or like a burden to others.', type: 'normal' },
        { text: 'I sometimes pull away from friends, family, or plans.', type: 'normal' },
        { text: 'I often find it harder to concentrate or make decisions than usual.', type: 'normal' },
        { text: 'My appetite or weight sometimes shifts noticeably without trying.', type: 'normal' },
        { text: 'I sometimes feel numb or emotionally flat rather than cheerful.', type: 'normal' },
        { text: 'I often feel like basic routines take extra effort to push through.', type: 'normal' },
        { text: 'I sometimes dwell on past mistakes or worries when alone.', type: 'normal' },
        { text: 'I often feel weighed down before the day has even really started.', type: 'normal' },
        { text: 'I usually feel hopeful and forward-looking about my days.', type: 'reverse' },
        { text: 'I generally have steady energy for everyday work and activities.', type: 'reverse' },
        { text: 'I still enjoy humor, music, or time with people I care about.', type: 'reverse' },
        { text: 'I typically wake up feeling reasonably rested and ready.', type: 'reverse' },
        { text: 'I feel good about my value and worth as a person.', type: 'reverse' },
        { text: 'I usually stay engaged with my daily routines and interests.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'generalized-anxiety-disorder',
    name: 'Generalized Anxiety Disorder',
    summary: 'Ongoing worry across everyday life and practical calming techniques.',
    overview:
      'Generalized Anxiety Disorder (GAD) involves persistent, excessive worry about everyday areas such as health, finances, work, family, or minor tasks. Unlike brief stress before a big event, GAD feels like an alarm system that stays switched on even when things are relatively calm.',
    commonSigns: [
      'Difficulty shutting off "what-if" thoughts across several different areas of life.',
      'Physical muscle tension in the jaw, neck, shoulders, or stomach.',
      'Feeling restless, keyed up, easily fatigued, or irritable.',
      'Trouble falling asleep because the mind keeps rehearsing problems or future scenarios.',
      'Repeatedly seeking reassurance or over-preparing to eliminate uncertainty.',
    ],
    mythsVsReality: [
      {
        myth: 'Worrying nonstop helps prevent bad things from happening.',
        reality: 'Productive problem-solving leads to one concrete action; chronic worry loops exhaust the nervous system without changing outcomes.',
      },
      {
        myth: 'Anxiety is purely mental and does not affect the body.',
        reality: 'Chronic stress hormones commonly trigger headaches, jaw clenching, stomach upset, and fatigue.',
      },
    ],
    strengths:
      'Thoughtfulness, foresight, conscientiousness, and strong preparation skills once worry is kept in realistic proportion.',
    coping:
      'Write worries down during a scheduled 15-minute daily "worry window," practice slow exhale-focused breathing, limit late-night news/doomscrolling, get regular aerobic movement, and consider CBT or medical guidance.',
    whenToSeekHelp:
      'Talk with a primary care doctor or therapist if chronic worry, muscle tension, or sleep disruption persists for several months or interferes with enjoying daily life.',
    relatedSlugs: ['social-anxiety-disorder', 'agoraphobia', 'ocd'],
    quizTitle: 'Generalized Anxiety Reflection Quiz',
    quizIntro: 'Reflect on how often ongoing worry or mental tension runs in the background of your day.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with chronic, hard-to-control everyday worry right now.',
      midMessage:
        'Your responses show moderate alignment with ongoing worry or muscle tension. Calming routines and clear boundaries around "what-ifs" can help.',
      highMessage:
        'Your responses reflect strong alignment with persistent generalized worry and physical tension. Talking with a counselor or healthcare provider can help.',
      questions: [
        { text: 'I often feel worried about everyday things even when nothing is immediately wrong.', type: 'normal' },
        { text: 'I sometimes find it hard to stop or turn off anxious thoughts once they start.', type: 'normal' },
        { text: 'I often carry tension in my neck, shoulders, jaw, or stomach.', type: 'normal' },
        { text: 'I sometimes jump to worst-case scenarios about work, money, health, or family.', type: 'normal' },
        { text: 'I often feel on edge, keyed up, or mentally restless.', type: 'normal' },
        { text: 'I sometimes have trouble falling or staying asleep because my mind is running.', type: 'normal' },
        { text: 'I often seek reassurance from others or double-check things to ease worry.', type: 'normal' },
        { text: 'I sometimes feel worn out from worrying so much over the course of a day.', type: 'normal' },
        { text: 'I often worry about things that are outside my control.', type: 'normal' },
        { text: 'I sometimes find it hard to relax even during downtime or weekends.', type: 'normal' },
        { text: 'I often get irritated or impatient when stress builds up.', type: 'normal' },
        { text: 'I sometimes feel a vague sense of dread or unease for no clear reason.', type: 'normal' },
        { text: 'I often over-prepare or replay conversations looking for problems.', type: 'normal' },
        { text: 'I sometimes feel like I cannot fully let my guard down.', type: 'normal' },
        { text: 'I usually let go of minor worries once I have handled what I can.', type: 'reverse' },
        { text: 'My body generally feels relaxed and loose during calm moments.', type: 'reverse' },
        { text: 'I typically fall asleep easily without racing worries.', type: 'reverse' },
        { text: 'I rarely feel stuck in what-if loops over everyday tasks.', type: 'reverse' },
        { text: 'I can usually enjoy quiet downtime without feeling restless.', type: 'reverse' },
        { text: 'I feel calm and steady in most routine situations.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'narcissistic-personality-disorder',
    name: 'Narcissistic Personality Disorder',
    summary: 'Patterns around self-image, validation, empathy, and interpersonal dynamics.',
    overview:
      'Narcissistic Personality Disorder (NPD) involves pervasive patterns of grandiosity or status focus, a strong need for admiration, fragile self-esteem beneath outward confidence, and difficulty recognizing or tuning into the emotional needs of others.',
    commonSigns: [
      'Sharp defensiveness, anger, or withdrawal when receiving criticism or feedback.',
      'Preoccupation with status, superiority, special recognition, or being admired.',
      'Steering conversations back to personal achievements, status, or grievances.',
      'Difficulty tuning into others’ feelings or apologizing without shifting blame.',
      'Fluctuating between outward confidence and hidden insecurity when validation drops.',
    ],
    mythsVsReality: [
      {
        myth: 'Confidence and taking pride in achievements equals narcissism.',
        reality: 'Healthy confidence allows mutual respect, accountability, and genuine interest in others; NPD involves rigid self-protection that strains relationships.',
      },
      {
        myth: 'People with narcissistic patterns never feel insecure.',
        reality: 'Fragile self-worth and intense shame sensitivity often drive the constant pursuit of external admiration.',
      },
    ],
    strengths:
      'Drive, leadership initiative, and vision that can become genuinely constructive when paired with accountability and active listening.',
    coping:
      'Practice pausing before reacting to feedback, ask open-ended questions and summarize what the other person said before responding, separate personal worth from status, and work with a therapist on relational empathy.',
    whenToSeekHelp:
      'Consider therapy if recurring relationship breakdowns, intense reactions to criticism, or emptiness when validation fades are affecting your personal or professional life.',
    relatedSlugs: ['personality-disorder', 'borderline-personality-disorder', 'bipolar-disorder'],
    quizTitle: 'Self-Image & Relationships Reflection',
    quizIntro: 'Consider how reactions to criticism, approval, and others’ viewpoints show up in your interactions.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with strong validation-seeking or criticism-sensitivity patterns.',
      midMessage:
        'Your responses show moderate alignment with sensitivity to feedback or desire for recognition. Staying open to mutual perspectives helps.',
      highMessage:
        'Your responses reflect strong alignment with pronounced needs for status/recognition or sharp reactions to criticism. Self-reflection and coaching or therapy can support healthier dynamics.',
      questions: [
        { text: 'I sometimes feel strongly stung or defensive when someone criticizes me.', type: 'normal' },
        { text: 'I often care a lot about being seen as special, capable, or ahead of the pack.', type: 'normal' },
        { text: 'I sometimes find it hard to see things from another person’s point of view.', type: 'normal' },
        { text: 'I often want recognition or appreciation when I put in effort.', type: 'normal' },
        { text: 'I sometimes feel frustrated when others do not match my standards or pace.', type: 'normal' },
        { text: 'I often steer conversations toward my own experiences, wins, or opinions.', type: 'normal' },
        { text: 'I sometimes feel resentful when someone else gets spotlight I wanted.', type: 'normal' },
        { text: 'I often expect special understanding or flexibility from others.', type: 'normal' },
        { text: 'I sometimes struggle to admit fault without feeling diminished.', type: 'normal' },
        { text: 'I often measure my standing by status, success, or how impressed others are.', type: 'normal' },
        { text: 'I sometimes tune out others’ feelings when I am focused on my own goals.', type: 'normal' },
        { text: 'I sometimes feel secretly insecure beneath a confident front.', type: 'normal' },
        { text: 'I often prefer being in charge rather than taking direction.', type: 'normal' },
        { text: 'I sometimes feel dismissed if people do not agree with my view.', type: 'normal' },
        { text: 'I usually listen closely and validate how others feel even when I disagree.', type: 'reverse' },
        { text: 'I can generally take constructive feedback without feeling attacked.', type: 'reverse' },
        { text: 'I feel genuinely happy for others’ wins without comparing myself.', type: 'reverse' },
        { text: 'I easily admit when I am wrong and apologize sincerely.', type: 'reverse' },
        { text: 'I enjoy collaborative teamwork where credit is shared naturally.', type: 'reverse' },
        { text: 'My self-worth feels secure without needing constant praise.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'ocd',
    name: 'Obsessive-Compulsive Disorder (OCD)',
    summary: 'Intrusive thoughts (obsessions) and repetitive behaviors or mental acts (compulsions).',
    overview:
      'Obsessive-Compulsive Disorder (OCD) is driven by a cycle of unwanted, intrusive thoughts, images, or doubts (obsessions) that spark intense anxiety, followed by repetitive physical or mental rituals (compulsions) performed to neutralize the distress or achieve certainty.',
    commonSigns: [
      'Unwanted, distressing intrusive thoughts about safety, harm, contamination, morality, or mistakes.',
      'Repetitive checking of locks, stoves, appliances, sent messages, or body sensations.',
      'Mental rituals such as silent counting, repeating phrases, or mentally reviewing past events.',
      'Needing items arranged symmetrically or redoing tasks until they feel "just right."',
      'Frequently asking others for reassurance to feel certain nothing bad will happen.',
    ],
    mythsVsReality: [
      {
        myth: 'OCD is just liking a tidy desk or color-coded bookshelf.',
        reality: 'Enjoying neatness feels pleasant; OCD involves distressing, unwanted obsessions and time-consuming rituals driven by fear or discomfort.',
      },
      {
        myth: 'Having a disturbing intrusive thought means you want to act on it.',
        reality: 'OCD latches onto the exact opposite of a person’s values—intrusive thoughts are unwanted alarms, not desires.',
      },
    ],
    strengths:
      'Conscientiousness, strong moral care, and perseverance that can be redirected toward tolerating uncertainty rather than feeding rituals.',
    coping:
      'Practice delaying a checking or reassurance ritual by 5–10 minutes and letting anxiety peak and fall naturally, label intrusive thoughts as "OCD noise" rather than urgent warnings, and work with a therapist trained in Exposure and Response Prevention (ERP).',
    whenToSeekHelp:
      'Consult an OCD-trained therapist if intrusive thoughts or repetitive physical/mental rituals take more than an hour a day, cause significant distress, or make you late or exhausted.',
    relatedSlugs: ['generalized-anxiety-disorder', 'anorexia', 'autism'],
    quizTitle: 'OCD Self-Reflection Quiz',
    quizIntro: 'Notice how often unwanted thoughts or repetitive checking/mental habits pull at your attention.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with intrusive-thought or compulsive-ritual patterns right now.',
      midMessage:
        'Your responses show moderate alignment with recurring thoughts or checking/ordering habits. Practicing delay before rituals can help.',
      highMessage:
        'Your responses reflect strong alignment with obsessive thoughts and compulsive behaviors. Exposure and response prevention (ERP) with a specialist is a proven path forward.',
      questions: [
        { text: 'I sometimes get unwanted, repetitive thoughts or images that pop into my head.', type: 'normal' },
        { text: 'I often feel a strong urge to check things repeatedly (locks, switches, messages, tasks).', type: 'normal' },
        { text: 'I sometimes feel uneasy until something is arranged, aligned, or "just right."', type: 'normal' },
        { text: 'I often do mental reviewing, counting, or repeating to ease anxious thoughts.', type: 'normal' },
        { text: 'I sometimes wash my hands or clean longer than necessary to feel certain.', type: 'normal' },
        { text: 'I often feel relief only briefly after doing a checking or repeating habit.', type: 'normal' },
        { text: 'I sometimes worry that a bad thought means something bad will happen.', type: 'normal' },
        { text: 'I often spend noticeable time fighting or trying to neutralize intrusive thoughts.', type: 'normal' },
        { text: 'I sometimes feel stuck in a loop where resisting a habit feels harder than doing it.', type: 'normal' },
        { text: 'I often ask for reassurance over and over to feel sure everything is okay.', type: 'normal' },
        { text: 'I sometimes avoid certain numbers, words, objects, or situations out of unease.', type: 'normal' },
        { text: 'I often feel mentally drained by repetitive thoughts or checking routines.', type: 'normal' },
        { text: 'I sometimes re-read or re-write simple notes or texts until they feel safe.', type: 'normal' },
        { text: 'I sometimes notice my routines take extra time even when I am running late.', type: 'normal' },
        { text: 'I usually check something once and move on without second-guessing.', type: 'reverse' },
        { text: 'Unwanted thoughts rarely stick around or bother me for long.', type: 'reverse' },
        { text: 'I can easily leave minor imperfections alone without fixing them.', type: 'reverse' },
        { text: 'I rarely feel compelled to repeat actions or mental checks to feel calm.', type: 'reverse' },
        { text: 'I tolerate uncertainty comfortably without needing extra reassurance.', type: 'reverse' },
        { text: 'My daily habits rarely feel driven by anxiety or compulsion.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'personality-disorder',
    name: 'Personality Disorder',
    summary: 'Long-standing patterns of thinking, feeling, and relating to others.',
    overview:
      'Personality disorders are enduring, inflexible patterns of inner experience, emotional regulation, impulse control, and interpersonal relating that begin by early adulthood and cause recurring friction across work, friendships, and close relationships.',
    commonSigns: [
      'Repeating similar conflicts or misunderstandings across different relationships and workplaces.',
      'Rigid all-or-nothing thinking when under pressure or feeling criticized.',
      'Difficulty balancing personal boundaries—swinging between over-accommodating and shutting people out.',
      'Strong reactions to perceived disrespect, loss of control, or unclear expectations.',
      'Coping habits that feel protective in the moment but create isolation or stress over time.',
    ],
    mythsVsReality: [
      {
        myth: 'Personality patterns are permanent and impossible to change.',
        reality: 'While deeply ingrained, targeted therapy helps people recognize automatic patterns, build flexible responses, and significantly improve relationship stability.',
      },
      {
        myth: 'Having a personality pattern means someone is a "bad" person.',
        reality: 'Many rigid coping styles originally developed as survival adaptations to early stress or unstable environments.',
      },
    ],
    strengths:
      'Self-reflection, distinct perspectives, and strong capacity for personal growth once recurring triggers are identified clearly.',
    coping:
      'Keep a brief journal of recurring conflict triggers to spot patterns early, practice pausing before reacting, state boundaries calmly and clearly, and engage in structured psychotherapy.',
    whenToSeekHelp:
      'Consider working with a licensed therapist if long-standing patterns in trust, boundaries, anger, or self-image repeatedly undermine your relationships or career.',
    relatedSlugs: ['borderline-personality-disorder', 'narcissistic-personality-disorder', 'ptsd'],
    quizTitle: 'Personality Patterns Reflection Quiz',
    quizIntro: 'Reflect on long-standing habits in how you handle stress, boundaries, and close relationships.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with long-standing interpersonal or stress-pattern friction right now.',
      midMessage:
        'Your responses show moderate alignment with recurring relationship or boundary patterns. Spotting triggers early helps build steadier habits.',
      highMessage:
        'Your responses reflect strong alignment with long-standing patterns that create friction in stress or relationships. Working with a therapist can help build new options.',
      questions: [
        { text: 'I notice the same kind of friction showing up across different relationships over time.', type: 'normal' },
        { text: 'I sometimes struggle with boundaries—either letting too much in or shutting people out.', type: 'normal' },
        { text: 'I often feel misunderstood by people close to me despite trying to explain myself.', type: 'normal' },
        { text: 'Under stress, I sometimes fall into rigid or extreme ways of seeing situations.', type: 'normal' },
        { text: 'I often find it hard to trust others’ motives or stay open when things feel tense.', type: 'normal' },
        { text: 'I sometimes react to everyday conflict with strong defensiveness or withdrawal.', type: 'normal' },
        { text: 'I often feel like my core coping habits have been in place for many years.', type: 'normal' },
        { text: 'I sometimes feel caught off guard by how strongly interpersonal stress affects me.', type: 'normal' },
        { text: 'I often find compromise difficult when I feel my autonomy or safety is tested.', type: 'normal' },
        { text: 'I sometimes feel isolated or distant even when people are around.', type: 'normal' },
        { text: 'I often carry lingering tension from past disagreements or slights.', type: 'normal' },
        { text: 'I sometimes find my habits help in the short term but create stress later.', type: 'normal' },
        { text: 'I often feel uneasy when expectations in a relationship feel unclear.', type: 'normal' },
        { text: 'I sometimes have trouble shifting gears when a plan or dynamic changes.', type: 'normal' },
        { text: 'I usually navigate disagreements flexibly and find middle ground easily.', type: 'reverse' },
        { text: 'My boundaries feel healthy, clear, and comfortable in most relationships.', type: 'reverse' },
        { text: 'I generally adapt my reactions smoothly when life or people shift.', type: 'reverse' },
        { text: 'I feel at ease trusting and connecting with others over the long term.', type: 'reverse' },
        { text: 'I rarely repeat the same relationship stress patterns.', type: 'reverse' },
        { text: 'I feel grounded and adaptable during ongoing life stress.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'ptsd',
    name: 'Post-Traumatic Stress Disorder (PTSD)',
    summary: 'Responses following distressing or traumatic events and ways to find support.',
    overview:
      'Post-Traumatic Stress Disorder (PTSD) can develop after experiencing or witnessing a frightening, dangerous, or deeply distressing event. The nervous system remains stuck in survival mode, triggering intrusive memories, avoidance, negative mood shifts, and heightened vigilance long after danger has passed.',
    commonSigns: [
      'Unwanted flashbacks, vivid memories, or nightmares tied to past trauma.',
      'Avoiding places, conversations, crowds, or reminders that trigger distress.',
      'Hypervigilance—scanning rooms, sitting with your back to a wall, or startling easily at loud sounds.',
      'Feeling emotionally numb, guarded, or disconnected from loved ones.',
      'Irritability, trouble sleeping, or sudden surges of panic when triggered.',
    ],
    mythsVsReality: [
      {
        myth: 'PTSD only affects military combat veterans.',
        reality: 'PTSD can follow accidents, medical emergencies, assault, natural disasters, sudden loss, or prolonged interpersonal trauma.',
      },
      {
        myth: 'People with PTSD should just forget the past and move on.',
        reality: 'Trauma responses live in the body’s threat-detection system; evidence-based therapies help the brain re-file the memory as past rather than present danger.',
      },
    ],
    strengths:
      'Strong situational awareness, protective instincts, and deep resilience when supported in safe, steady environments.',
    coping:
      'Use present-moment sensory grounding (naming five things you see and feel right now), maintain predictable daily routines, pace difficult conversations, and explore trauma-focused therapies such as EMDR or Cognitive Processing Therapy.',
    whenToSeekHelp:
      'Connect with a trauma-informed therapist or doctor if intrusive memories, nightmares, avoidance, or constant alertness last more than a month after a stressful event.',
    relatedSlugs: ['agoraphobia', 'generalized-anxiety-disorder', 'borderline-personality-disorder'],
    quizTitle: 'PTSD Self-Reflection Quiz',
    quizIntro: 'Check in on whether reminders of past stress, jumpy alertness, or avoidance show up recently.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with trauma-reminder, avoidance, or hyper-alertness patterns right now.',
      midMessage:
        'Your responses show moderate alignment with post-stress reminders or heightened alertness. Grounding and pacing can help you feel steadier.',
      highMessage:
        'Your responses reflect strong alignment with PTSD-related patterns such as intrusive reminders, avoidance, or staying on high alert. Trauma-informed care can provide supportive tools.',
      questions: [
        { text: 'I sometimes get unwanted memories, images, or reminders of a past stressful event.', type: 'normal' },
        { text: 'I often stay on high alert, scanning my surroundings or watching for danger.', type: 'normal' },
        { text: 'I sometimes avoid places, people, sounds, or topics that remind me of past distress.', type: 'normal' },
        { text: 'I often startle easily at sudden noises or unexpected movements.', type: 'normal' },
        { text: 'I sometimes have trouble sleeping or experience unsettling dreams.', type: 'normal' },
        { text: 'I often feel emotionally guarded, numb, or detached from people around me.', type: 'normal' },
        { text: 'Certain everyday triggers sometimes make my body react as if danger is right now.', type: 'normal' },
        { text: 'I often feel irritable, jumpy, or on edge for no obvious current reason.', type: 'normal' },
        { text: 'I sometimes push away thoughts about difficult events so I do not feel overwhelmed.', type: 'normal' },
        { text: 'I often feel unsafe or uneasy in situations that feel unpredictable.', type: 'normal' },
        { text: 'I sometimes feel distant from my own feelings or surroundings during stress.', type: 'normal' },
        { text: 'I often find it hard to concentrate when reminders of past stress come up.', type: 'normal' },
        { text: 'I sometimes feel heavy guilt or self-blame tied to difficult past events.', type: 'normal' },
        { text: 'I often need quiet, control, or familiar spaces to feel settled.', type: 'normal' },
        { text: 'I usually feel safe and relaxed in my everyday environment.', type: 'reverse' },
        { text: 'Sudden sounds or surprises rarely make me jump or feel alarmed.', type: 'reverse' },
        { text: 'I can talk about or think about past hard events without feeling flooded.', type: 'reverse' },
        { text: 'I generally sleep soundly and feel rested.', type: 'reverse' },
        { text: 'I feel open, connected, and present with people in my life.', type: 'reverse' },
        { text: 'Past difficulties rarely intrude on my current peace of mind.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'seasonal-affective-disorder',
    name: 'Seasonal Affective Disorder',
    summary: 'Seasonal mood and energy shifts tied to changing daylight.',
    overview:
      'Seasonal Affective Disorder (SAD) is a recurring pattern of depression linked to seasonal changes in daylight, most commonly starting in late fall and easing in spring. Shorter daylight hours disrupt circadian rhythms, melatonin timing, and serotonin activity.',
    commonSigns: [
      'Noticeable drop in energy, motivation, and focus as autumn and winter days shorten.',
      'Oversleeping or struggling to wake up on dark mornings.',
      'Increased cravings for carbohydrates, sweets, and comfort foods.',
      'Pulling back from social plans or outdoor routines ("hibernating").',
      'Feeling noticeably lighter and more energetic once spring daylight returns.',
    ],
    mythsVsReality: [
      {
        myth: 'SAD is just complaining about cold weather.',
        reality: 'SAD is a recognized clinical pattern driven by reduced light exposure affecting brain chemistry and circadian sleep-wake clocks.',
      },
      {
        myth: 'You have to wait until spring to feel any relief.',
        reality: 'Morning outdoor light, bright light therapy lamps, regular exercise, and clinical care can significantly lift winter symptoms.',
      },
    ],
    strengths:
      'Predictable seasonal timing that lets you put protective light, movement, and sleep habits in place before darker months peak.',
    coping:
      'Get outside into natural daylight within an hour of waking—even on cloudy days—stay active outdoors year-round, keep a steady wake time, ask a doctor about a 10,000-lux light therapy box or vitamin D check, and plan low-key social touchpoints.',
    whenToSeekHelp:
      'Speak with a healthcare provider if seasonal low mood, oversleeping, or lethargy returns every fall or winter and interferes with work or daily routines.',
    relatedSlugs: ['depression', 'bipolar-disorder', 'generalized-anxiety-disorder'],
    quizTitle: 'Seasonal Mood Reflection Quiz',
    quizIntro: 'Reflect on how shorter days and seasonal weather shifts affect your mood, sleep, and drive.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with seasonal mood or energy dips right now.',
      midMessage:
        'Your responses show moderate alignment with seasonal changes in energy, sleep, or mood. Morning light and regular movement can help.',
      highMessage:
        'Your responses reflect strong alignment with seasonal mood and energy shifts. Planning daily light exposure, routine, and medical guidance can be very helpful.',
      questions: [
        { text: 'My energy and motivation often dip when days get shorter or darker.', type: 'normal' },
        { text: 'I sometimes feel heavier, slower, or more sluggish during fall or winter months.', type: 'normal' },
        { text: 'I often want to sleep longer or find it harder to get up on dark mornings.', type: 'normal' },
        { text: 'I sometimes crave more carbs, sweets, or comfort food during colder or gloomy stretches.', type: 'normal' },
        { text: 'I often feel less social or more inclined to stay indoors during gray weather.', type: 'normal' },
        { text: 'I sometimes notice my mood brightens noticeably on sunny or longer days.', type: 'normal' },
        { text: 'I often feel a seasonal drag on my focus and daily drive.', type: 'normal' },
        { text: 'I sometimes feel restless or low when stuck inside due to weather or short daylight.', type: 'normal' },
        { text: 'I often feel like I am running at half speed during darker months.', type: 'normal' },
        { text: 'I sometimes experience a recurring slump around the same time of year.', type: 'normal' },
        { text: 'I often find it harder to stay active when daylight fades early.', type: 'normal' },
        { text: 'I sometimes feel mildly sad or flat during long stretches of overcast weather.', type: 'normal' },
        { text: 'I often notice my sleep schedule drifting later in darker seasons.', type: 'normal' },
        { text: 'I sometimes look forward to warmer, brighter days just to feel like myself again.', type: 'normal' },
        { text: 'My mood and energy stay just as steady in winter as in warmer months.', type: 'reverse' },
        { text: 'Shorter days rarely affect my sleep, appetite, or motivation.', type: 'reverse' },
        { text: 'I stay just as active and social during gray or cold seasons.', type: 'reverse' },
        { text: 'I wake up feeling ready regardless of how dark it is outside.', type: 'reverse' },
        { text: 'Seasonal weather shifts rarely change how I feel day to day.', type: 'reverse' },
        { text: 'I feel consistent drive and optimism all year round.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'schizoaffective-disorder',
    name: 'Schizoaffective Disorder',
    summary: 'Experiences involving both mood episodes and psychosis-related symptoms.',
    overview:
      'Schizoaffective disorder combines features of schizophrenia—such as hallucinations, fixed unshared beliefs (delusions), or disorganized thinking—with major mood episodes (depression, mania, or both). Symptoms vary widely from person to person and respond best to coordinated medical and psychosocial care.',
    commonSigns: [
      'Hearing voices, sounds, or noticing sensory perceptions that others around you do not share.',
      'Holding strong suspicions or beliefs that persist despite contradictory evidence.',
      'Distinct periods of deep depression or elevated, fast-paced manic energy.',
      'Tangential, scattered, or hard-to-organize speech and thoughts under stress.',
      'Difficulty maintaining work, self-care, or social routines during flare-ups.',
    ],
    mythsVsReality: [
      {
        myth: 'Schizoaffective disorder means having "split personalities."',
        reality: 'It does not involve multiple personalities; it refers to overlapping mood symptoms and reality-perception changes.',
      },
      {
        myth: 'People with schizoaffective disorder cannot live stable, meaningful lives.',
        reality: 'With consistent medical care, sleep stability, and supportive routines, many people manage symptoms effectively and pursue personal goals.',
      },
    ],
    strengths:
      'Self-awareness gained from tracking early warning signs, resilience, and strong benefit from steady daily structure and trusted allies.',
    coping:
      'Keep consistent sleep and meal schedules, reduce high-stress sensory overload, designate a trusted friend or family member to help reality-check early warning signs, and maintain regular follow-ups with a psychiatric care team.',
    whenToSeekHelp:
      'Seek prompt evaluation from a psychiatrist or healthcare professional if you experience voices, unusual perceptions, strong suspicious beliefs, or severe mood episodes.',
    relatedSlugs: ['schizophrenia', 'bipolar-disorder', 'depression'],
    quizTitle: 'Schizoaffective Patterns Reflection',
    quizIntro: 'Consider recent changes in perception, thought clarity, and mood or energy.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with combined mood-and-perception shift patterns right now.',
      midMessage:
        'Your responses show moderate alignment with shifts in mood, energy, or perception. Keeping a steady routine and checking in with trusted support is helpful.',
      highMessage:
        'Your responses reflect strong alignment with overlapping mood and perception changes. Connecting with a mental health professional can help keep care steady and safe.',
      questions: [
        { text: 'I sometimes experience both noticeable mood swings and unusual changes in how I perceive things.', type: 'normal' },
        { text: 'I sometimes hear sounds, voices, or notice sensory impressions others do not.', type: 'normal' },
        { text: 'My thoughts sometimes feel tangled, jumpy, or unusually hard to organize.', type: 'normal' },
        { text: 'I sometimes hold strong beliefs or suspicions that others tell me sound unlikely.', type: 'normal' },
        { text: 'I often notice changes in perception alongside shifts in mood or sleep.', type: 'normal' },
        { text: 'I sometimes feel disconnected from what is happening around me.', type: 'normal' },
        { text: 'I sometimes find everyday conversations harder to follow when stress rises.', type: 'normal' },
        { text: 'I sometimes feel unusually watched, targeted, or singled out without clear proof.', type: 'normal' },
        { text: 'I often feel pulled between intense mood shifts and unusual mental experiences.', type: 'normal' },
        { text: 'I sometimes double-check with trusted people to see how I am reading a situation.', type: 'normal' },
        { text: 'I sometimes feel my grip on daily routines slip when mood and thoughts shift together.', type: 'normal' },
        { text: 'I often feel tired from sorting through intense feelings and perceptions.', type: 'normal' },
        { text: 'I sometimes notice people around me reacting to things I am not perceiving.', type: 'normal' },
        { text: 'I sometimes feel unsettled when my thoughts and mood move out of sync.', type: 'normal' },
        { text: 'My perceptions of reality feel clear, steady, and grounded most days.', type: 'reverse' },
        { text: 'My thinking usually stays organized and easy to follow even under stress.', type: 'reverse' },
        { text: 'I rarely experience unusual sensory impressions or unfounded suspicions.', type: 'reverse' },
        { text: 'My mood and everyday perception of events stay consistent.', type: 'reverse' },
        { text: 'I feel steady and clear-headed in routine daily interactions.', type: 'reverse' },
        { text: 'I rarely feel out of touch with what is going on around me.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'schizophrenia',
    name: 'Schizophrenia',
    summary: 'Differences in perception, thought organization, motivation, and daily support.',
    overview:
      'Schizophrenia is a complex brain condition that affects how a person filters sensory perceptions, organizes thoughts, expresses emotion, and stays motivated in everyday life. Early, ongoing treatment and supportive environments make a major difference in long-term stability.',
    commonSigns: [
      'Hearing voices or experiencing sensory perceptions that others do not perceive.',
      'Fixed beliefs or suspicions (such as feeling watched or targeted) that feel real despite contrary facts.',
      'Disorganized thinking—losing the thread mid-sentence or struggling to structure steps.',
      'Reduced motivation, flattened emotional expression, or pulling back from social contact.',
      'Difficulty filtering background noise and stimulation in busy environments.',
    ],
    mythsVsReality: [
      {
        myth: 'Schizophrenia means having multiple personalities.',
        reality: 'Schizophrenia affects perception and thought processing; dissociative identity conditions are completely separate.',
      },
      {
        myth: 'People with schizophrenia are typically violent.',
        reality: 'The vast majority of people with schizophrenia are not violent and are far more likely to be withdrawn or vulnerable to harm themselves.',
      },
    ],
    strengths:
      'Unique ways of perceiving the world, persistence, and strong responsiveness to predictable routines and supportive care teams.',
    coping:
      'Maintain a calm, structured daily schedule, minimize high-stress triggers and substance use, break tasks into simple checklists, and stay consistently connected with a psychiatrist, therapist, and trusted support people.',
    whenToSeekHelp:
      'Consult a physician or mental health specialist right away if you or someone close notices voices, ungrounded beliefs, severe thought confusion, or sudden social withdrawal.',
    relatedSlugs: ['schizoaffective-disorder', 'bipolar-disorder', 'depression'],
    quizTitle: 'Schizophrenia Self-Reflection Quiz',
    quizIntro: 'Reflect on recent experiences with focus, thought clarity, sensory impressions, and daily motivation.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with perception, thought-organization, or withdrawal patterns right now.',
      midMessage:
        'Your responses show moderate alignment with changes in thought clarity, sensory focus, or social drive. Calm structure and support can help.',
      highMessage:
        'Your responses reflect strong alignment with shifts in perception, thought clarity, or daily motivation. Partnering with a clinical team can offer steady support.',
      questions: [
        { text: 'I sometimes hear voices or notice sensory experiences that aren’t there for others.', type: 'normal' },
        { text: 'My thoughts sometimes feel scattered, blocked, or hard to put into clear words.', type: 'normal' },
        { text: 'I sometimes feel suspicious or convinced others mean harm without clear evidence.', type: 'normal' },
        { text: 'I often find it hard to start or stick with everyday activities or self-care.', type: 'normal' },
        { text: 'I sometimes feel emotionally flat or less expressive than I used to be.', type: 'normal' },
        { text: 'I often pull back from socializing or find being around people tiring.', type: 'normal' },
        { text: 'I sometimes feel like ordinary events carry hidden or personal meaning for me.', type: 'normal' },
        { text: 'I often lose the thread of what someone is saying mid-conversation.', type: 'normal' },
        { text: 'I sometimes feel uneasy or guarded around familiar places or people.', type: 'normal' },
        { text: 'I often feel low drive or a lack of spark for daily plans.', type: 'normal' },
        { text: 'I sometimes feel like my mind is racing or crowded with competing impressions.', type: 'normal' },
        { text: 'I often check in with a trusted person or provider when things feel off.', type: 'normal' },
        { text: 'I sometimes feel overwhelmed by noise, crowds, or complex tasks.', type: 'normal' },
        { text: 'I often feel a gap between what I want to do and my energy to do it.', type: 'normal' },
        { text: 'My thoughts usually flow clearly and logically from start to finish.', type: 'reverse' },
        { text: 'I generally feel grounded in reality and everyday surroundings.', type: 'reverse' },
        { text: 'I rarely experience hearing things or holding unusual beliefs others doubt.', type: 'reverse' },
        { text: 'I usually stay motivated and engaged with daily routines.', type: 'reverse' },
        { text: 'I feel comfortable expressing emotions and connecting with others.', type: 'reverse' },
        { text: 'Conversations and everyday tasks usually feel straightforward to follow.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'social-anxiety-disorder',
    name: 'Social Anxiety Disorder',
    summary: 'Fear of scrutiny or judgment in social or performance situations.',
    overview:
      'Social Anxiety Disorder involves intense fear of being judged, embarrassed, criticized, or rejected in social interactions or performance settings. Even everyday tasks—such as making phone calls, speaking up in meetings, or eating around others—can trigger strong self-consciousness and physical stress.',
    commonSigns: [
      'Worrying days or weeks ahead about upcoming gatherings, meetings, or introductions.',
      'Physical symptoms in social moments such as blushing, sweating, trembling, or a racing heart.',
      'Holding back opinions or avoiding conversations for fear of sounding awkward.',
      'Replaying conversations afterward and criticizing what you said ("post-event rumination").',
      'Turning down opportunities, classes, or invites to avoid being observed.',
    ],
    mythsVsReality: [
      {
        myth: 'Social anxiety is just ordinary shyness.',
        reality: 'Shyness is mild initial reserve that fades quickly; social anxiety causes intense distress and avoidance that can limit work and relationships.',
      },
      {
        myth: 'Everyone around you notices every tiny sign of nervousness.',
        reality: 'Internal feelings like a fast heartbeat or warm face feel dramatic from the inside but are rarely noticeable to others.',
      },
    ],
    strengths:
      'Attentiveness, empathy, thoughtfulness before speaking, and genuine appreciation for authentic one-on-one connections.',
    coping:
      'Shift focus outward onto curiosity about the other person rather than self-monitoring, practice small low-stakes social reps (saying hello to a cashier or asking one question in a group), drop post-conversation replay loops, and consider CBT.',
    whenToSeekHelp:
      'Reach out to a therapist or doctor if fear of social judgment holds you back from jobs, friendships, healthcare visits, or everyday activities.',
    relatedSlugs: ['generalized-anxiety-disorder', 'agoraphobia', 'autism'],
    quizTitle: 'Social Anxiety Reflection Quiz',
    quizIntro: 'Notice how often worry about judgment or awkwardness holds you back in social moments.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with social-judgment or performance-anxiety patterns right now.',
      midMessage:
        'Your responses show moderate alignment with social self-consciousness or nervousness. Small, low-stakes steps can build ease.',
      highMessage:
        'Your responses reflect strong alignment with social anxiety patterns such as fear of judgment or avoiding social situations. Supportive practice or counseling can help.',
      questions: [
        { text: 'I often worry that people will judge me, criticize me, or think I look awkward.', type: 'normal' },
        { text: 'I sometimes avoid conversations, calls, or gatherings because I feel nervous.', type: 'normal' },
        { text: 'I often replay things I said in social situations and worry they came out wrong.', type: 'normal' },
        { text: 'I sometimes feel my heart race, face flush, or voice shake in social settings.', type: 'normal' },
        { text: 'I often feel self-conscious when people are watching me do ordinary tasks.', type: 'normal' },
        { text: 'I sometimes hold back my opinions in groups for fear of sounding foolish.', type: 'normal' },
        { text: 'I often feel anxious days or hours before a social event or meeting.', type: 'normal' },
        { text: 'I sometimes worry that others will notice my nervousness.', type: 'normal' },
        { text: 'I sometimes turn down invites or opportunities because of social discomfort.', type: 'normal' },
        { text: 'I often feel tense when meeting new people or making small talk.', type: 'normal' },
        { text: 'I sometimes compare myself unfavorably to others in social settings.', type: 'normal' },
        { text: 'I often feel relieved once a social interaction or presentation is over.', type: 'normal' },
        { text: 'I sometimes struggle to make eye contact or speak up when feeling watched.', type: 'normal' },
        { text: 'I often worry about saying something embarrassing or boring.', type: 'normal' },
        { text: 'I usually feel relaxed and natural talking with new or familiar people.', type: 'reverse' },
        { text: 'I rarely worry about looking foolish or being judged in social moments.', type: 'reverse' },
        { text: 'I generally speak up comfortably in groups or meetings.', type: 'reverse' },
        { text: 'I seldom replay conversations afterward looking for mistakes.', type: 'reverse' },
        { text: 'I enjoy social plans without feeling anxious beforehand.', type: 'reverse' },
        { text: 'Being the center of attention occasionally feels fine to me.', type: 'reverse' },
      ],
    },
  },
];