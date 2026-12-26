/* © 2026 Dental Motion Graphics · caption writer engine */
/* ================= Dental Caption Writer: content + generator (25 Dec 2026) =================
   No AI and no network: every caption is put together here from hand-written blocks (hooks per tone, facts, signs, aftercare,
   myths, before/after story parts, fun lines, calls to action) in natural English and Egyptian Arabic. A seeded shuffle picks the
   blocks so the three variations never repeat a line, and 🔄 gives a new set. Nothing promises a medical result: no "painless",
   "guaranteed", "permanent" or "best"; before/after posts carry "Real patient · results vary".
   Arabic captions talk to the audience in the plural (احجزوا، سنانكم) so they fit every reader. */

const CW_TREAT = [
  {id: 'rct', ic: '🦷', ar: 'حشو عصب', en: 'Root canal', page: 'endo-reel-studio', sar: 'استوديو ريلز العصب', sen: 'Endo Reel Studio'},
  {id: 'implant', ic: '🔩', ar: 'زراعة', en: 'Implant', page: 'implant-reel-studio', sar: 'استوديو ريلز الزراعة', sen: 'Implant Reel Studio'},
  {id: 'crown', ic: '👑', ar: 'تركيبة', en: 'Crown', page: 'cavity-reel-studio', sar: 'استوديو الحشو والتركيبات', sen: 'Fillings & Crowns Studio'},
  {id: 'veneers', ic: '✨', ar: 'فينير', en: 'Veneers', page: 'cavity-reel-studio', sar: 'استوديو الحشو والتركيبات', sen: 'Fillings & Crowns Studio'},
  {id: 'filling', ic: '🪥', ar: 'حشو', en: 'Filling', page: 'cavity-reel-studio', sar: 'استوديو الحشو والتركيبات', sen: 'Fillings & Crowns Studio'},
  {id: 'whitening', ic: '🤍', ar: 'تبييض', en: 'Whitening', page: 'whitening-reel-studio', sar: 'استوديو التبييض', sen: 'Whitening Reel Studio'},
  {id: 'scaling', ic: '🫧', ar: 'تنظيف جير', en: 'Scaling', page: 'scaling-reel-studio', sar: 'استوديو تنظيف الجير', sen: 'Scaling Reel Studio'},
  {id: 'ortho', ic: '😁', ar: 'تقويم', en: 'Braces & aligners', page: 'ortho-reel-studio', sar: 'استوديو التقويم', sen: 'Ortho Progress Studio'},
  {id: 'extraction', ic: '🩹', ar: 'خلع', en: 'Extraction', page: 'patient-explainer-studio', sar: 'فيديوهات شرح للمرضى', sen: 'Patient Explainer Studio'},
  {id: 'kids', ic: '🧸', ar: 'أسنان الأطفال', en: 'Kids', page: 'patient-explainer-studio', sar: 'فيديوهات شرح للمرضى', sen: 'Patient Explainer Studio'},
  {id: 'makeover', ic: '💫', ar: 'ابتسامة جديدة', en: 'Smile makeover', page: 'smile-design-studio', sar: 'استوديو تصميم الابتسامة', sen: 'Smile Design Studio'},
  {id: 'tip', ic: '💡', ar: 'نصيحة اليوم', en: 'Tip of the day', page: 'patient-explainer-studio', sar: 'فيديوهات شرح للمرضى', sen: 'Patient Explainer Studio'},
];
const CW_TONES = [
  {id: 'pro', ic: '🩺', ar: 'رسمي', en: 'Professional'},
  {id: 'friendly', ic: '😊', ar: 'ودود', en: 'Friendly'},
  {id: 'fun', ic: '😄', ar: 'خفيف ومرح', en: 'Fun'},
  {id: 'edu', ic: '📚', ar: 'تعليمي', en: 'Educational'},
  {id: 'story', ic: '🔁', ar: 'قصة قبل وبعد', en: 'Before/after story'},
];
const cwTreat = id => CW_TREAT.find(t => t.id === id) || CW_TREAT[0];

/* Per treatment and language:
   N name (title) · n name in a sentence · ha aftercare hook · hp / hf / hu hooks (professional / friendly / fun)
   f facts · w signs and reasons · a aftercare · m myths [myth, fact] · sb / sp / sr story: before, what we did, result · u fun lines */
const CW_C = {
  rct: {
    en: {N: "Root canal treatment", n: "root canal treatment", ha: "After your root canal: what to do 📝",
      hp: ["Root canal treatment: keeping your own tooth is always worth it.", "When the nerve of a tooth is inflamed or infected, root canal treatment can save the tooth."],
      hf: ["Toothache keeping you up at night? Let's talk about root canals 😊", "Heard scary stories about root canals? Here's what really happens 💬"],
      hu: ["Root canals have a bad reputation. Time to clear their name 😄", "Your tooth called: it wants to stay, not leave 🦷📞"],
      f: ["The treatment cleans the inflamed nerve out of the tooth's canals, then seals them.", "It is done under local anaesthetic, so the area is numb while we work.", "It usually takes one or two visits, depending on the tooth.", "Back teeth often need a crown afterwards to protect them from breaking."],
      w: ["Signs to check: pain when you bite, sensitivity to hot or cold that lingers, or swelling near a tooth.", "A deep cavity or a cracked tooth can reach the nerve even before it hurts."],
      a: ["Avoid chewing on that side until the final filling or crown is done.", "Mild tenderness for a few days is common; follow the painkiller advice your dentist gave you.", "Brush and floss as usual, and keep your follow-up visit."],
      m: [["A root canal is extremely painful.", "It is done under local anaesthetic, and its aim is to relieve the pain the infection causes."], ["Pulling the tooth is better than treating it.", "Keeping your natural tooth is usually the first choice when it can be saved."]],
      sb: ["This patient came in with strong pain in a back tooth that made sleeping hard.", "A deep cavity had reached the nerve of this tooth."],
      sp: ["We cleaned and shaped the canals, then filled them and sealed the tooth.", "Under local anaesthetic, we treated the canals step by step and checked each stage on an X-ray."],
      sr: ["The tooth is saved and chewing feels comfortable again.", "Same tooth, kept in place, ready for its crown."],
      u: ["A root canal doesn't remove the tooth, it removes the problem inside it.", "Think of it as a deep clean for the inside of your tooth 🧹"]},
    ar: {N: "حشو العصب", n: "حشو العصب", ha: "بعد حشو العصب: تعملوا إيه؟ 📝",
      hp: ["حشو العصب: الحفاظ على سنتكم الطبيعية دايمًا يستاهل.", "لما عصب السنة يلتهب أو يتلوث، حشو العصب ممكن ينقذها."],
      hf: ["عندكم ضرس واجعكم ومش عارفين تناموا؟ تعالوا نتكلم عن حشو العصب 😊", "سمعتوا حكايات مخيفة عن حشو العصب؟ تعالوا نقولكم اللي بيحصل بجد 💬"],
      hu: ["حشو العصب واخد سمعة وحشة على الفاضي، والنهارده هنصالحكم عليه 😄", "السنة بتقولكم: أنا عايزة أفضل معاكم، مش عايزة أمشي 🦷"],
      f: ["العلاج بينضّف العصب الملتهب من قنوات السنة، وبعدين يقفلها كويس.", "بيتعمل بالبنج الموضعي، فالمكان بيبقى متخدّر واحنا شغالين.", "غالبًا بياخد زيارة أو اتنين على حسب السنة.", "الضروس اللي ورا غالبًا بتحتاج تركيبة بعده علشان تحميها من الكسر."],
      w: ["خلّوا بالكم من: ألم لما تعضّوا، حساسية من السخن أو الساقع بتطوّل، أو ورم جنب السنة.", "التسوس العميق أو الشرخ ممكن يوصل للعصب حتى قبل ما يوجع."],
      a: ["بلاش أكل على الناحية دي لحد ما الحشو النهائي أو التركيبة تتركب.", "إحساس بسيط كام يوم ده طبيعي، وامشوا على المسكّن اللي الدكتور كتبه.", "اغسلوا سنانكم واستخدموا الخيط عادي، ومتنسوش ميعاد المتابعة."],
      m: [["حشو العصب بيوجع جدًا.", "بيتعمل بالبنج الموضعي، وهدفه أصلًا إنه يريّح من وجع الالتهاب."], ["الخلع أحسن من العلاج.", "الحفاظ على السنة الطبيعية غالبًا هو الاختيار الأول طول ما ينفع تتعالج."]],
      sb: ["الحالة دي جاتلنا بألم جامد في ضرس ورا، لدرجة إن النوم كان صعب.", "التسوس في السنة دي كان عميق ووصل للعصب."],
      sp: ["نضّفنا القنوات وشكّلناها، وبعدين حشيناها وقفلنا السنة.", "بالبنج الموضعي اشتغلنا على القنوات خطوة بخطوة، وراجعنا كل مرحلة بالأشعة."],
      sr: ["السنة اتحافظ عليها، والأكل رجع مريح تاني.", "نفس السنة فضلت مكانها، وجاهزة للتركيبة."],
      u: ["حشو العصب مش بيشيل السنة، بيشيل المشكلة اللي جواها.", "اعتبروه تنضيف عميق لجوه السنة 🧹"]},
  },
  implant: {
    en: {N: "Dental implants", n: "dental implants", ha: "After your implant: what to do 📝",
      hp: ["A dental implant replaces a missing tooth from the root up.", "Missing a tooth? An implant is one of the ways to replace it."],
      hf: ["Missing a tooth and hiding your smile? Let's talk implants 😊", "Curious how dental implants work? Here's the short version 💬"],
      hu: ["Gap in your smile? Let's fill it the modern way 🔩", "A new tooth just joined the team 🦷✨"],
      f: ["An implant is a small titanium post placed in the jaw bone, where the root used to be.", "After healing, a crown is fixed on top so it looks and works like a tooth.", "Healing usually takes a few months before the final crown.", "The bone is checked first with an X-ray or a CBCT scan."],
      w: ["A missing tooth, a tooth that cannot be saved, or a loose bridge or denture are common reasons to ask about implants.", "Replacing a missing tooth helps keep the neighbouring teeth from drifting into the gap."],
      a: ["Eat soft food for the first days and avoid chewing on the area.", "Keep it clean: brush gently and use the mouthwash your dentist recommends.", "Don't smoke, it slows healing, and keep your follow-up visits."],
      m: [["Implants are only for older people.", "Adults of many ages can be suitable; it depends on general health and the bone."], ["Once it's in, an implant needs no care.", "Implants need brushing, flossing and check-ups, just like natural teeth."]],
      sb: ["This patient had lived with a missing tooth for a long time and avoided smiling.", "A broken tooth that could not be saved had left a gap."],
      sp: ["We planned the implant position on a CBCT scan, then placed it under local anaesthetic.", "After the healing period, we fixed a crown on the implant."],
      sr: ["The gap is closed and the smile looks complete again.", "A fixed tooth where the missing one used to be."],
      u: ["The root is new, the confidence is all yours 😁", "Implants: because your smile deserves a full team 🦷🦷🦷"]},
    ar: {N: "زراعة الأسنان", n: "زراعة الأسنان", ha: "بعد الزراعة: تعملوا إيه؟ 📝",
      hp: ["الزرعة بتعوّض السنة الناقصة من الجذر لفوق.", "عندكم سنة ناقصة؟ الزراعة من الطرق اللي بتعوّضها."],
      hf: ["سنة ناقصة ومخلياكم تداروا ضحكتكم؟ تعالوا نتكلم عن الزراعة 😊", "عايزين تعرفوا الزراعة بتشتغل إزاي؟ دي الحكاية باختصار 💬"],
      hu: ["مكان فاضي في الابتسامة؟ هنملاه على الطريقة الحديثة 🔩", "سنة جديدة دخلت الفريق 🦷✨"],
      f: ["الزرعة مسمار صغير من التيتانيوم بيتحط في عضم الفك مكان الجذر.", "بعد ما المكان يلم، بتتركب عليها تركيبة شكلها وشغلها زي السنة.", "فترة الالتئام غالبًا بتاخد كام شهر قبل التركيبة النهائية.", "بنكشف على العضم الأول بالأشعة أو بالأشعة المقطعية (CBCT)."],
      w: ["سنة ناقصة، أو سنة مينفعش تتعالج، أو كوبري أو طقم مش ثابت: دي أسباب شائعة تسألوا فيها عن الزراعة.", "تعويض السنة الناقصة بيساعد إن السنان اللي جنبها متميلش على المكان الفاضي."],
      a: ["كُلوا أكل طري أول كام يوم، وبلاش مضغ على المكان.", "حافظوا على النضافة: فرشاة بالراحة، والمضمضة اللي الدكتور قال عليها.", "بلاش تدخين لأنه بيأخر الالتئام، وخليكم على مواعيد المتابعة."],
      m: [["الزراعة للكبار في السن بس.", "ناس كتير من أعمار مختلفة ينفع لهم، والفيصل هو الصحة العامة والعضم."], ["الزرعة مش محتاجة أي عناية.", "الزرعة محتاجة فرشاة وخيط ومتابعة زي السنان الطبيعية بالظبط."]],
      sb: ["الحالة دي كانت عايشة بسنة ناقصة من فترة طويلة، والضحكة كانت بتتدارى.", "سنة مكسورة مكنش ينفع تتعالج، وسابت مكان فاضي."],
      sp: ["خططنا مكان الزرعة على الأشعة المقطعية، وركبناها بالبنج الموضعي.", "بعد فترة الالتئام ركبنا التركيبة على الزرعة."],
      sr: ["المكان الفاضي اتقفل، والابتسامة رجعت كاملة.", "سنة ثابتة مكان السنة الناقصة."],
      u: ["الجذر جديد، والثقة بتاعتكم 😁", "الزراعة: علشان ابتسامتكم تستاهل فريق كامل 🦷🦷🦷"]},
  },
  crown: {
    en: {N: "Dental crowns", n: "dental crowns", ha: "Got a new crown? Here's how to look after it 📝",
      hp: ["A crown covers and protects a weak or broken tooth.", "When a filling is not enough, a crown can rebuild the tooth."],
      hf: ["Got a tooth that keeps breaking? A crown may help 😊", "What is a dental crown? Here it is in two minutes 💬"],
      hu: ["Every tooth deserves to feel like royalty 👑", "A crown: the helmet your tooth didn't know it needed ⛑️"],
      f: ["A crown is a cap made to fit over the whole tooth.", "It can be made of zirconia, e.max (lithium disilicate) or porcelain fused to metal.", "The tooth is shaped, a scan or impression is taken, and the crown is made to fit.", "A temporary crown protects the tooth while the final one is being made."],
      w: ["After a root canal on a back tooth, a large broken filling, or a cracked tooth.", "Crowns can also improve the shape or colour of a tooth."],
      a: ["Avoid sticky and very hard food on the temporary crown.", "Brush and floss around the crown every day, especially near the gum.", "If your bite feels high, call your dentist for a quick adjustment."],
      m: [["A tooth with a crown can't get decay.", "The edge where the crown meets the tooth can still decay, so cleaning matters."], ["All crowns look fake.", "Modern ceramic crowns are matched to the shade of your other teeth."]],
      sb: ["This patient had a back tooth with a large old filling that kept breaking.", "After root canal treatment, this tooth needed protection."],
      sp: ["We prepared the tooth, took a digital scan and fitted a ceramic crown.", "We chose the shade together, then cemented the final crown."],
      sr: ["The tooth is protected and blends in with the others.", "A strong tooth again, ready for everyday chewing."],
      u: ["New crown, same you, more confidence 👑", "Your tooth just got an upgrade ⬆️"]},
    ar: {N: "التركيبات (الكراون)", n: "التركيبات", ha: "ركّبتوا تركيبة جديدة؟ دي طريقة العناية بيها 📝",
      hp: ["التركيبة بتغطي السنة الضعيفة أو المكسورة وتحميها.", "لما الحشو ميكفيش، التركيبة بتبني السنة من جديد."],
      hf: ["عندكم سنة كل شوية تتكسر؟ يمكن التركيبة هي الحل 😊", "يعني إيه تركيبة؟ في دقيقتين 💬"],
      hu: ["كل سنة تستاهل تتعامل معاملة الملوك 👑", "التركيبة دي الخوذة اللي سنتكم كانت محتاجاها ⛑️"],
      f: ["التركيبة غطا متفصّل على مقاس السنة كلها.", "ممكن تبقى زيركون أو إيماكس أو بورسلين على معدن.", "بنظبط شكل السنة، وناخد مقاس أو سكان، والتركيبة تتعمل على المقاس ده.", "تركيبة مؤقتة بتحمي السنة لحد ما النهائية تجهز."],
      w: ["بعد حشو عصب في ضرس ورا، أو حشو كبير اتكسر، أو سنة مشروخة.", "التركيبة كمان ممكن تحسّن شكل أو لون السنة."],
      a: ["بلاش الأكل اللازق أو الناشف أوي على التركيبة المؤقتة.", "اغسلوا ونضّفوا بالخيط حوالين التركيبة كل يوم، خصوصًا جنب اللثة.", "لو حاسين إن العضة عالية، كلّموا الدكتور يظبطها في دقايق."],
      m: [["السنة اللي عليها تركيبة مبتسوّسش.", "الحتة اللي التركيبة بتقابل فيها السنة ممكن تسوّس، فالنضافة مهمة."], ["كل التركيبات شكلها صناعي.", "التركيبات الخزف الحديثة لونها بيتختار على لون باقي السنان."]],
      sb: ["الحالة دي كان عندها ضرس فيه حشو قديم كبير كل شوية يتكسر.", "بعد حشو العصب، السنة دي كانت محتاجة حماية."],
      sp: ["ظبطنا شكل السنة، وخدنا سكان ديجيتال، وركبنا تركيبة خزف.", "اخترنا اللون سوا، وبعدين ثبّتنا التركيبة النهائية."],
      sr: ["السنة اتحمت، ولونها ماشي مع باقي السنان.", "سنة قوية تاني، وجاهزة للأكل كل يوم."],
      u: ["تركيبة جديدة، نفس الضحكة، وثقة أكتر 👑", "سنتكم اترقّت ⬆️"]},
  },
  veneers: {
    en: {N: "Veneers", n: "veneers", ha: "New veneers? Here's how to look after them 📝",
      hp: ["Veneers are thin ceramic or composite layers that change the shape and colour of front teeth.", "Veneers: a planned way to change how your front teeth look."],
      hf: ["Ever wished you could change the shape of your front teeth? Let's talk veneers 😊", "Thinking about veneers? Here's what to know first 💬"],
      hu: ["Front-teeth glow-up loading… ✨", "Veneers: your teeth's red-carpet look 🎬"],
      f: ["A veneer covers the front surface of a tooth.", "Ceramic veneers (like e.max) are made in a lab; composite veneers are built directly in the clinic.", "Planning comes first: photos, a smile design and often a mock-up you can try.", "How much the tooth is shaped depends on the case; some cases need very little."],
      w: ["Chipped, worn, uneven or discoloured front teeth, or small gaps between them.", "Whitening changes the shade, not the shape; veneers can change both."],
      a: ["Avoid biting very hard things with your front teeth: nails, pens, ice.", "Wear a night guard if you grind your teeth.", "Keep regular check-ups and cleanings."],
      m: [["Veneers ruin your natural teeth.", "A good plan keeps tooth shaping as small as the case allows."], ["Veneers always look too white and fake.", "The shade and shape are chosen to suit your face, and you decide."]],
      sb: ["This patient wasn't happy with the shape and colour of their front teeth.", "Old fillings and small chips made these front teeth look uneven."],
      sp: ["We designed the smile first, tried it as a mock-up, then made ceramic veneers.", "Once the mock-up was approved, we prepared the teeth minimally and bonded the veneers."],
      sr: ["A natural-looking smile that suits their face.", "The same smile, with the new shape and shade they chose."],
      u: ["Shape, shade, smile: pick all three 😁", "Veneers: when your front teeth get their own stylist 💅"]},
    ar: {N: "الفينير", n: "الفينير", ha: "عملتوا فينير؟ حافظوا عليه كده 📝",
      hp: ["الفينير طبقات رقيقة من الخزف أو الكومبوزيت بتغيّر شكل ولون السنان اللي قدام.", "الفينير: طريقة مدروسة نغيّر بيها شكل السنان الأمامية."],
      hf: ["نفسكم تغيّروا شكل سنانكم اللي قدام؟ تعالوا نتكلم عن الفينير 😊", "بتفكروا في الفينير؟ دي حاجات لازم تعرفوها الأول 💬"],
      hu: ["السنان الأمامية داخلة على مرحلة جديدة… ✨", "الفينير: إطلالة السجادة الحمرا لسنانكم 🎬"],
      f: ["الفينير بيغطي الوش الأمامي للسنة.", "فينير الخزف (زي الإيماكس) بيتعمل في المعمل، والكومبوزيت بيتعمل في العيادة على طول.", "التخطيط الأول: صور، وتصميم ابتسامة، وغالبًا موك أب تجرّبوه.", "قد إيه السنة هتتبرد بيختلف من حالة للتانية، وفي حالات بتحتاج حاجة بسيطة جدًا."],
      w: ["سنان أمامية مكسورة حتة، أو متآكلة، أو مش متساوية، أو لونها متغيّر، أو بينها فراغات صغيرة.", "التبييض بيغيّر اللون بس، والفينير ممكن يغيّر الشكل واللون."],
      a: ["بلاش تقطعوا حاجات ناشفة بسنانكم اللي قدام: ضوافر، أقلام، تلج.", "لو بتجزّوا على سنانكم بالليل، استخدموا الواقي الليلي.", "خليكم على الكشف والتنضيف الدوري."],
      m: [["الفينير بيبوّظ السنان الطبيعية.", "الخطة الكويسة بتخلي برد السنة أقل حاجة الحالة تسمح بيها."], ["الفينير دايمًا أبيض زيادة وشكله صناعي.", "اللون والشكل بيتختاروا على مقاس الوش، والقرار قراركم."]],
      sb: ["الحالة دي مكنتش مبسوطة من شكل ولون السنان اللي قدام.", "حشوات قديمة وكسور صغيرة خلّت السنان الأمامية شكلها مش متساوي."],
      sp: ["صممنا الابتسامة الأول، وجربناها موك أب، وبعدين عملنا فينير خزف.", "بعد ما الموك أب اتوافق عليه، بردنا السنان برد بسيط ولزقنا الفينير."],
      sr: ["ابتسامة شكلها طبيعي وماشية مع الوش.", "نفس الابتسامة، بالشكل واللون اللي اتختاروا سوا."],
      u: ["الشكل واللون والضحكة: اختاروا التلاتة 😁", "الفينير: لما سنانكم يبقى ليها ستايليست خاص 💅"]},
  },
  filling: {
    en: {N: "Tooth-coloured fillings", n: "tooth-coloured fillings", ha: "After your filling: what to do 📝",
      hp: ["A small cavity treated early keeps the treatment small.", "Tooth-coloured fillings repair decay and blend in with your tooth."],
      hf: ["That little dark spot on your tooth? Let's check it early 😊", "Fillings, explained simply 💬"],
      hu: ["Plot twist: that 'stain' might be a cavity 🕵️", "Cavities don't fix themselves (we checked) 😅"],
      f: ["The decay is cleaned out and the tooth is rebuilt with composite, a tooth-coloured material.", "The shade is matched to your tooth so the filling blends in.", "Each layer is hardened with a blue curing light.", "Treating decay early often means a smaller filling."],
      w: ["Sensitivity to sweets or cold, food getting stuck, or a dark spot or hole in a tooth.", "Many cavities don't hurt at first; a check-up and an X-ray can find them."],
      a: ["You can eat once the numbness wears off; be careful not to bite your lip or cheek while numb.", "Slight sensitivity for a few days can happen.", "Cut down on sugary snacks and brush twice a day with fluoride toothpaste."],
      m: [["If it doesn't hurt, there's no cavity.", "Early cavities are often painless, and that's the best time to treat them."], ["White fillings are weak.", "Modern composites are strong enough for everyday chewing when used in the right case."]],
      sb: ["This patient noticed food getting stuck between two back teeth.", "A routine check-up found decay under an old dark filling."],
      sp: ["We removed the decay and rebuilt the tooth layer by layer with composite.", "We matched the shade, then shaped and polished the filling."],
      sr: ["The tooth is restored and blends in with its natural colour.", "Clean, sealed and back to normal chewing."],
      u: ["Small cavity today, small filling today. Big cavity later… you get the idea 😉", "Sugar: 0. Your tooth: 1 🦷"]},
    ar: {N: "الحشو التجميلي", n: "الحشو التجميلي", ha: "بعد الحشو: تعملوا إيه؟ 📝",
      hp: ["التسوس الصغير لو اتعالج بدري، العلاج بيفضل بسيط.", "الحشو التجميلي بيصلّح التسوس، ولونه بيبقى زي لون السنة."],
      hf: ["النقطة الغامقة اللي في سنتكم دي؟ تعالوا نكشف عليها بدري 😊", "الحشو ببساطة كده 💬"],
      hu: ["مفاجأة: البقعة دي ممكن تكون تسوس 🕵️", "التسوس مبيصلّحش نفسه (جربنا) 😅"],
      f: ["بنشيل التسوس، ونبني السنة تاني بالكومبوزيت، وهي مادة لونها زي لون السنة.", "اللون بيتختار على لون سنتكم علشان الحشو ميبانش.", "كل طبقة بتتصلّب بلمبة الضوء الأزرق.", "علاج التسوس بدري غالبًا معناه حشو أصغر."],
      w: ["حساسية من الحلو أو الساقع، أو أكل بيتحشر، أو بقعة غامقة أو خرم في السنة.", "تسوس كتير مبيوجعش في الأول، والكشف والأشعة بيلاقوه."],
      a: ["تقدروا تاكلوا بعد ما البنج يروح، وخلّوا بالكم متعضّوش شفايفكم أو خدكم وانتو متخدّرين.", "شوية حساسية كام يوم ممكن تحصل.", "قللوا السكريات بين الوجبات، واغسلوا سنانكم مرتين في اليوم بمعجون فيه فلورايد."],
      m: [["طالما مش بتوجع يبقى مفيش تسوس.", "التسوس في الأول غالبًا مبيوجعش، ودي أحسن فرصة لعلاجه."], ["الحشو الأبيض ضعيف.", "الكومبوزيت الحديث قوي كفاية للأكل اليومي لما يتحط في الحالة المناسبة."]],
      sb: ["الحالة دي كانت ملاحظة إن الأكل بيتحشر بين ضرسين ورا.", "في كشف عادي لقينا تسوس تحت حشو قديم غامق."],
      sp: ["شلنا التسوس، وبنينا السنة طبقة طبقة بالكومبوزيت.", "اخترنا اللون المناسب، وبعدين شكّلنا الحشو ولمّعناه."],
      sr: ["السنة اتصلّحت، ولونها ماشي مع لونها الطبيعي.", "نضيفة ومقفولة، ورجعت للأكل الطبيعي."],
      u: ["تسوس صغير النهارده = حشو صغير النهارده. تسوس كبير بعدين… انتو فاهمين 😉", "السكر: ٠ … سنتكم: ١ 🦷"]},
  },
  whitening: {
    en: {N: "Teeth whitening", n: "teeth whitening", ha: "After whitening: how to keep the shade 📝",
      hp: ["Professional whitening lightens the natural shade of your teeth under a dentist's care.", "Whitening in the clinic starts with a check-up, not with a gel."],
      hf: ["Coffee lover? Tea lover? Let's talk whitening ☕😊", "Want a brighter smile for a special day? Here's how whitening works 💬"],
      hu: ["Coffee won a round. Your smile is about to answer back ☕", "Brighter smile? Say less 🤍"],
      f: ["A whitening gel is applied to the teeth while the gums are protected.", "Results differ from person to person; your starting shade matters.", "Fillings, crowns and veneers don't change colour with whitening.", "Some people feel temporary sensitivity during or after treatment."],
      w: ["Teeth that have yellowed or darkened over time from coffee, tea or smoking.", "A check-up comes first: cavities and gum problems are treated before whitening."],
      a: ["For the first 48 hours, go easy on coffee, tea, cola and other strong colours.", "Use a toothpaste for sensitive teeth if you feel sensitivity.", "Touch-ups and regular cleanings help the shade last longer."],
      m: [["Whitening damages enamel.", "Done under a dentist's supervision with proper products, whitening is considered safe for enamel."], ["Whitening works on everything in your mouth.", "Crowns, veneers and fillings keep their colour, so some may need replacing to match."]],
      sb: ["This patient felt their teeth had turned yellow over the years.", "Coffee every morning had left its mark on this smile."],
      sp: ["After a check-up and a cleaning, we did an in-clinic whitening session.", "We protected the gums, applied the whitening gel and checked the shade step by step."],
      sr: ["A lighter shade, measured on the shade guide.", "The same smile, a few shades lighter."],
      u: ["Your smile, but in HD 🤍", "Whitening: the brightness setting your smile was waiting for 🔆"]},
    ar: {N: "تبييض الأسنان", n: "تبييض الأسنان", ha: "بعد التبييض: تحافظوا على اللون إزاي؟ 📝",
      hp: ["التبييض في العيادة بيفتّح لون السنان الطبيعي تحت إشراف الدكتور.", "التبييض الصح بيبدأ بكشف، مش بجل."],
      hf: ["بتحبوا القهوة والشاي؟ تعالوا نتكلم عن التبييض ☕😊", "عندكم مناسبة وعايزين ضحكة أفتح؟ ده اللي بيحصل في التبييض 💬"],
      hu: ["القهوة كسبت جولة… بس الضحكة هترد ☕", "ضحكة أفتح؟ من عنينا 🤍"],
      f: ["بنحط جل التبييض على السنان بعد ما نحمي اللثة.", "النتيجة بتختلف من شخص للتاني، ولون السنان في الأول بيفرق.", "الحشو والتركيبات والفينير لونهم مبيتغيّرش بالتبييض.", "في ناس بتحس بحساسية مؤقتة أثناء أو بعد التبييض."],
      w: ["سنان لونها اصفرّ أو غمق مع الوقت من القهوة أو الشاي أو التدخين.", "الكشف الأول: التسوس ومشاكل اللثة بيتعالجوا قبل التبييض."],
      a: ["أول ٤٨ ساعة خفّفوا القهوة والشاي والكولا وأي حاجة لونها غامق.", "لو حسيتوا بحساسية استخدموا معجون للسنان الحساسة.", "جلسات التظبيط والتنضيف الدوري بيخلّوا اللون يعيش أكتر."],
      m: [["التبييض بيبوّظ المينا.", "التبييض تحت إشراف دكتور وبمواد مناسبة يعتبر آمن على المينا."], ["التبييض بيبيّض كل حاجة في البق.", "التركيبات والفينير والحشو لونهم بيفضل زي ما هو، وممكن بعضهم يحتاج يتغيّر علشان يبقى على نفس اللون."]],
      sb: ["الحالة دي كانت حاسة إن السنان اصفرّت مع السنين.", "فنجان القهوة كل يوم الصبح ساب أثره على الضحكة دي."],
      sp: ["بعد الكشف والتنضيف عملنا جلسة تبييض في العيادة.", "حمينا اللثة، وحطينا جل التبييض، وراجعنا اللون خطوة بخطوة."],
      sr: ["لون أفتح، متقاس على دليل الألوان.", "نفس الضحكة، أفتح بكام درجة."],
      u: ["ضحكتكم بس بجودة HD 🤍", "التبييض: الإضاءة اللي ضحكتكم كانت مستنياها 🔆"]},
  },
  scaling: {
    en: {N: "Scaling and polishing", n: "scaling and polishing", ha: "After your cleaning: keep it that way 📝",
      hp: ["Scaling removes hardened tartar that a toothbrush cannot remove.", "Healthy gums start with a professional clean."],
      hf: ["When was your last dental cleaning? Be honest 😄", "Bleeding gums when you brush? Here's why a cleaning helps 💬"],
      hu: ["Tartar has been living on your teeth rent-free. Time to evict it 🧹", "Your teeth after a cleaning: ✨ squeaky ✨"],
      f: ["Tartar (calculus) is hardened plaque; only dental instruments can remove it.", "Tartar near the gums can lead to bleeding and gum disease.", "An ultrasonic scaler removes the tartar, then the teeth are polished.", "Many dentists advise a cleaning every 6 months; your dentist will tell you what suits you."],
      w: ["Bleeding gums, bad breath, or yellow-brown deposits near the gum line.", "Smokers and people with braces often build up tartar faster."],
      a: ["Gums may feel tender for a day or two; that settles.", "Brush twice a day and clean between your teeth with floss or interdental brushes.", "Book your next cleaning before you forget."],
      m: [["Cleaning makes teeth loose.", "Tartar and gum disease loosen teeth; removing the tartar helps the gums."], ["Cleaning wears down the enamel.", "Scaling removes deposits from the tooth surface; it doesn't wear away healthy enamel."]],
      sb: ["This patient's gums bled every time they brushed.", "Tartar had built up behind the lower front teeth."],
      sp: ["We removed the tartar with an ultrasonic scaler, then polished the teeth.", "A full clean, then simple tips for brushing and flossing at home."],
      sr: ["Clean teeth and a fresh start for the gums.", "The tartar is gone; the follow-up visit will check the gums."],
      u: ["Fresh breath, clean teeth, no tartar tenants 😁", "Plaque: 0. Your smile: 1 🦷"]},
    ar: {N: "تنظيف الجير والتلميع", n: "تنظيف الجير", ha: "بعد التنضيف: حافظوا على النضافة دي 📝",
      hp: ["تنظيف الجير بيشيل الجير المتحجّر اللي الفرشاة مش بتقدر عليه.", "لثة سليمة بتبدأ بتنضيف عند الدكتور."],
      hf: ["آخر مرة نضّفتوا الجير كانت إمتى؟ بصراحة 😄", "لثتكم بتنزل دم وانتو بتغسلوا سنانكم؟ ده ليه التنضيف بيفرق 💬"],
      hu: ["الجير قاعد على سنانكم ببلاش من زمان… جه وقت الطرد 🧹", "السنان بعد التنضيف: ✨ بتلمع ✨"],
      f: ["الجير هو البلاك لما يتحجّر، ومبيتشالش غير بأدوات الدكتور.", "الجير جنب اللثة ممكن يعمل نزيف والتهاب في اللثة.", "جهاز الألتراسونيك بيشيل الجير، وبعدين بنلمّع السنان.", "دكاترة كتير بينصحوا بالتنضيف كل ٦ شهور، والدكتور هيقولكم المناسب ليكم."],
      w: ["لثة بتنزل دم، أو ريحة بق، أو ترسيبات صفرا أو بني جنب اللثة.", "المدخنين واللي عاملين تقويم غالبًا الجير بيتكوّن عندهم أسرع."],
      a: ["اللثة ممكن تبقى حساسة يوم أو اتنين، وبتهدى.", "اغسلوا سنانكم مرتين في اليوم، ونضّفوا بين السنان بالخيط أو الفرشاة الصغيرة.", "احجزوا ميعاد التنضيف الجاي قبل ما تنسوا."],
      m: [["التنضيف بيخلخل السنان.", "الجير والتهاب اللثة هما اللي بيخلخلوا السنان، وشيل الجير بيساعد اللثة."], ["التنضيف بيآكل المينا.", "التنضيف بيشيل الترسيبات من على السنة، ومش بيبري المينا السليمة."]],
      sb: ["لثة الحالة دي كانت بتنزل دم مع كل مرة غسيل سنان.", "الجير كان متراكم ورا السنان الأمامية اللي تحت."],
      sp: ["شلنا الجير بجهاز الألتراسونيك، وبعدين لمّعنا السنان.", "تنضيف كامل، وبعده نصايح بسيطة للفرشاة والخيط في البيت."],
      sr: ["سنان نضيفة، وبداية جديدة للثة.", "الجير راح، وزيارة المتابعة هتطمّنا على اللثة."],
      u: ["نَفَس منعش وسنان نضيفة ومن غير سكان جير 😁", "البلاك: ٠ … ضحكتكم: ١ 🦷"]},
  },
  ortho: {
    en: {N: "Braces and aligners", n: "braces and aligners", ha: "Braces or aligners? Daily care tips 📝",
      hp: ["Orthodontic treatment moves teeth gradually into a better position.", "Straighter teeth are also easier to clean."],
      hf: ["Braces or clear aligners? Let's talk about it 😊", "Thinking about straightening your teeth? Here's what to expect 💬"],
      hu: ["Teeth on the move: slowly but surely 🐢🦷", "Braces today, selfies tomorrow 🤳"],
      f: ["Braces use brackets and wires; clear aligners are a series of removable trays.", "Treatment time depends on the case, often from several months to a couple of years.", "Regular visits keep the treatment on track.", "After treatment, retainers help keep the teeth in their new position."],
      w: ["Crowded or crooked teeth, gaps, or a bite that doesn't meet well.", "Adults can have orthodontic treatment too, not only children."],
      a: ["Avoid hard and sticky food that can break brackets.", "Clean around the brackets carefully every day; an orthodontic brush helps.", "With aligners, wear them for the hours advised and take them out to eat."],
      m: [["Braces are only for teenagers.", "Many adults have orthodontic treatment."], ["Retainers are optional.", "Without retainers, teeth tend to move back."]],
      sb: ["This patient was unhappy with crowded front teeth.", "Gaps between the front teeth made this patient hide their smile."],
      sp: ["We planned the treatment and moved the teeth step by step.", "Clear aligners, changed on schedule, with regular check-ups."],
      sr: ["Straighter teeth, and a retainer to keep them there.", "The active treatment is done, and the retainer phase begins."],
      u: ["Patience + braces = a new smile 😁", "Every month, one step closer 📅"]},
    ar: {N: "التقويم", n: "التقويم", ha: "عاملين تقويم؟ نصايح العناية كل يوم 📝",
      hp: ["التقويم بيحرّك السنان بالتدريج لمكان أحسن.", "السنان المتظبطة كمان أسهل في التنضيف."],
      hf: ["تقويم عادي ولا شفاف؟ تعالوا نتكلم 😊", "بتفكروا تظبطوا سنانكم؟ ده اللي هيحصل 💬"],
      hu: ["السنان ماشية بالراحة بس واثقة 🐢🦷", "تقويم النهارده، سيلفي بكرة 🤳"],
      f: ["التقويم العادي فيه براكتس وسلك، والشفاف عبارة عن مجموعة أطقم شفافة بتتشال وتتركب.", "المدة على حسب الحالة، وغالبًا من كام شهر لسنة أو سنتين.", "المتابعة المنتظمة بتخلي العلاج ماشي صح.", "بعد التقويم، المثبّت بيساعد السنان تفضل في مكانها الجديد."],
      w: ["سنان مزحومة أو معوجة، أو فراغات، أو عضة مش مقفولة صح.", "الكبار كمان ينفع لهم تقويم، مش الأطفال بس."],
      a: ["بلاش الأكل الناشف أو اللازق اللي ممكن يكسر البراكتس.", "نضّفوا حوالين البراكتس كويس كل يوم، وفرشاة التقويم بتساعد.", "مع الشفاف: البسوه عدد الساعات اللي الدكتور قال عليها، واقلعوه وانتو بتاكلوا."],
      m: [["التقويم للمراهقين بس.", "كبار كتير بيعملوا تقويم."], ["المثبّت ملوش لازمة.", "من غير المثبّت السنان بتميل ترجع مكانها."]],
      sb: ["الحالة دي مكنتش مبسوطة من زحمة السنان اللي قدام.", "الفراغات بين السنان الأمامية كانت مخلّية الضحكة تتدارى."],
      sp: ["خططنا العلاج، وحركنا السنان خطوة بخطوة.", "تقويم شفاف بيتغيّر في مواعيده، مع متابعة منتظمة."],
      sr: ["سنان متظبطة أكتر، ومثبّت يحافظ عليها.", "العلاج خلص، ومرحلة المثبّت بدأت."],
      u: ["صبر + تقويم = ضحكة جديدة 😁", "كل شهر خطوة أقرب 📅"]},
  },
  extraction: {
    en: {N: "Tooth extraction", n: "tooth extraction", ha: "After an extraction: the first 24 hours 📝",
      hp: ["Sometimes removing a tooth is the healthiest choice, and we always explain why first.", "Wisdom teeth that don't have room can cause problems."],
      hf: ["Wisdom tooth giving you trouble? Let's talk 😊", "Getting a tooth out soon? Here's how to prepare 💬"],
      hu: ["Wisdom teeth: they arrived late and brought drama 🙄", "Some teeth are wise. Some just cause trouble 😅"],
      f: ["An extraction is done under local anaesthetic.", "An X-ray first shows the roots and what's around them.", "Wisdom teeth sometimes need a small surgical procedure.", "If it isn't a wisdom tooth, your dentist will talk with you about replacing it."],
      w: ["A tooth that can't be saved, a wisdom tooth that keeps swelling, or a tooth removed for orthodontic reasons.", "Pain and swelling around a back tooth that keep coming back are a reason to get checked."],
      a: ["Bite on the gauze for as long as your dentist told you.", "For the first 24 hours: no rinsing, spitting or smoking, and eat soft, cool food.", "A cold pack on the outside of the cheek helps with swelling on the first day."],
      m: [["You can smoke right after an extraction.", "Smoking can disturb the blood clot and slow healing."], ["Every wisdom tooth must come out.", "Not always: it depends on its position and whether it causes problems."]],
      sb: ["This patient had swelling around a lower wisdom tooth that kept coming back.", "A badly broken tooth could not be restored."],
      sp: ["We checked the X-ray, numbed the area and removed the tooth carefully.", "A planned surgical removal under local anaesthetic, with clear aftercare instructions."],
      sr: ["The tooth is out, and healing is checked at the follow-up visit.", "Problem tooth out, aftercare plan in hand."],
      u: ["Goodbye troublesome tooth, hello peace 😌", "Soft-food menu: unlocked 🍦"]},
    ar: {N: "خلع الأسنان", n: "الخلع", ha: "بعد الخلع: أول ٢٤ ساعة 📝",
      hp: ["ساعات الخلع بيبقى الاختيار الأصح، ودايمًا بنشرح السبب الأول.", "ضرس العقل اللي ملوش مكان ممكن يعمل مشاكل."],
      hf: ["ضرس العقل تاعبكم؟ تعالوا نتكلم 😊", "عندكم خلع قريب؟ تجهزوا إزاي 💬"],
      hu: ["ضرس العقل: جه متأخر وعمل دوشة 🙄", "في ضروس عاقلة… وفي ضروس عاملة مشاكل 😅"],
      f: ["الخلع بيتعمل بالبنج الموضعي.", "الأشعة الأول بتورّي الجذور واللي حواليها.", "ضرس العقل ساعات بيحتاج جراحة بسيطة.", "لو السنة مش ضرس عقل، الدكتور هيتكلم معاكم عن تعويضها."],
      w: ["سنة مينفعش تتعالج، أو ضرس عقل بيورم كل شوية، أو خلع علشان التقويم.", "ألم وورم حوالين ضرس ورا وبيرجعوا كل شوية: ده سبب للكشف."],
      a: ["اضغطوا على الشاش المدة اللي الدكتور قال عليها.", "أول ٢٤ ساعة: بلاش مضمضة أو تف أو تدخين، وكُلوا أكل طري وبارد.", "كمادات التلج على الخد من بره بتساعد في الورم أول يوم."],
      m: [["عادي تدخّنوا بعد الخلع على طول.", "التدخين ممكن يبوّظ الجلطة ويأخر الالتئام."], ["كل ضروس العقل لازم تتخلع.", "مش دايمًا: على حسب مكانها، ولو بتعمل مشاكل ولا لأ."]],
      sb: ["الحالة دي كان عندها ورم بيتكرر حوالين ضرس العقل اللي تحت.", "سنة مكسورة جامد مكنش ينفع تتصلّح."],
      sp: ["راجعنا الأشعة، وخدّرنا المكان، وخلعنا السنة بهدوء.", "خلع جراحي متخطط بالبنج الموضعي، مع تعليمات واضحة بعده."],
      sr: ["السنة اتشالت، والالتئام هنطمن عليه في زيارة المتابعة.", "السنة اللي كانت تاعبة اتشالت، وخطة العناية في إيدكم."],
      u: ["باي باي للضرس اللي تاعبنا، وأهلًا بالراحة 😌", "منيو الأكل الطري: اتفتح 🍦"]},
  },
  kids: {
    en: {N: "Kids' dentistry", n: "your child's dental visit", ha: "Healthy habits for little teeth 📝",
      hp: ["Baby teeth matter: they hold the space for the adult teeth.", "A first dental visit is advised by the first birthday, or when the first tooth appears."],
      hf: ["Little smiles need care too 🧸", "First dental visit for your little one? Here's how we keep it friendly 💬"],
      hu: ["Brave little patient of the day 🦸", "Tiny teeth, big smiles 😁"],
      f: ["A first visit by age one, or when the first tooth appears, is widely recommended.", "Fluoride varnish and fissure sealants help protect children's teeth from decay.", "Baby teeth hold the space for the adult teeth that come after them.", "Short, positive visits help children feel at ease at the dentist."],
      w: ["Dark spots on baby teeth, pain while eating, or falling asleep with a bottle of milk or juice.", "Regular check-ups catch decay early, while treatment is small."],
      a: ["Brush your child's teeth twice a day with fluoride toothpaste: a smear under age 3, a pea-sized amount from 3 to 6.", "Keep sweets and juice to mealtimes rather than all day.", "Help with brushing until your child can do it well, usually around age 7 or 8."],
      m: [["Baby teeth fall out anyway, so cavities don't matter.", "Decay in baby teeth can cause pain and infection, and can affect the adult teeth."], ["Children don't need a dentist until all their teeth are in.", "Early visits help prevent problems and build trust."]],
      sb: ["This little patient came in a bit worried about their first visit.", "A small cavity was found early during a routine check-up."],
      sp: ["We took it slowly, explained every step and kept the visit short and fun.", "A small filling and a fluoride varnish, one step at a time."],
      sr: ["A brave visit and a happy goodbye 🎉", "The tooth is treated and the next check-up is booked."],
      u: ["Brushing time is the best time ⏰🪥", "Super smiles start early 🦸"]},
    ar: {N: "أسنان الأطفال", n: "أسنان الأطفال", ha: "عادات حلوة لسنان الأطفال 📝",
      hp: ["سنان اللبن مهمة: بتحجز المكان للسنان الدايمة.", "أول زيارة لدكتور الأسنان يُفضّل تبقى على سن سنة، أو مع طلوع أول سنة."],
      hf: ["الضحكات الصغيرة محتاجة عناية برضه 🧸", "أول زيارة لطفلكم؟ ده اللي بنعمله علشان تبقى زيارة لطيفة 💬"],
      hu: ["بطل النهارده الصغير 🦸", "سنان صغيرة وضحكة كبيرة 😁"],
      f: ["أول زيارة على سن سنة أو مع طلوع أول سنة، ده المنصوح بيه.", "الفلورايد والسيلانت بيساعدوا يحموا سنان الأطفال من التسوس.", "سنان اللبن بتحجز المكان للسنان الدايمة اللي جاية بعدها.", "الزيارات القصيرة واللطيفة بتخلّي الطفل يتعوّد على الدكتور."],
      w: ["بقع غامقة على سنان اللبن، أو وجع وقت الأكل، أو نوم ببزازة لبن أو عصير.", "الكشف الدوري بيلاقي التسوس بدري، والعلاج بيبقى بسيط."],
      a: ["اغسلوا سنان طفلكم مرتين في اليوم بمعجون فيه فلورايد: قد حبة الرز تحت ٣ سنين، وقد حباية البسلة من ٣ لـ ٦.", "خلّوا الحلويات والعصير مع الوجبات بدل طول اليوم.", "ساعدوا طفلكم في الفرشاة لحد ما يعرف يغسل كويس، غالبًا على سن ٧ أو ٨."],
      m: [["سنان اللبن كده كده هتقع، يبقى التسوس مش مهم.", "تسوس سنان اللبن ممكن يعمل وجع والتهاب، ويأثّر على السنان الدايمة."], ["الطفل مش محتاج دكتور أسنان غير لما كل سنانه تطلع.", "الزيارات بدري بتمنع مشاكل وبتبني ثقة."]],
      sb: ["أول زيارة للدكتور، وكان في شوية قلق في الأول.", "في كشف عادي لقينا تسوس صغير بدري."],
      sp: ["مشينا بالراحة، وشرحنا كل خطوة، وخلّينا الزيارة قصيرة ولطيفة.", "حشو صغير وفلورايد، خطوة بخطوة."],
      sr: ["زيارة شجاعة، وباي باي بضحكة 🎉", "السنة اتعالجت، وميعاد الكشف الجاي اتحجز."],
      u: ["وقت الفرشاة أحلى وقت ⏰🪥", "الضحكات الحلوة بتبدأ بدري 🦸"]},
  },
  makeover: {
    en: {N: "Smile makeover", n: "a smile makeover", ha: "After your smile makeover: protect it 📝",
      hp: ["A smile makeover starts with a plan: photos, proportions and what you want.", "Smile design means planning the shape, length and shade of the teeth to suit your face."],
      hf: ["Dreaming of a new smile? It starts with a conversation 😊", "What goes into a smile makeover? Let's break it down 💬"],
      hu: ["Your smile's glow-up plan, step by step ✨", "Designed for your face, not copied from a catalogue 🎨"],
      f: ["Planning starts with photos and a digital smile design.", "A mock-up lets you preview the new shape before any final work.", "It may combine whitening, veneers, crowns, gum shaping or orthodontics.", "Every plan is personal: the right option depends on your teeth and gums."],
      w: ["Teeth that are uneven in shape, size or colour, worn edges, or gaps.", "If you hide your smile in photos, a consultation is a good first step."],
      a: ["Avoid biting hard things with veneers or crowns.", "Keep regular cleanings and check-ups to protect the work.", "Wear a night guard if your dentist advises one."],
      m: [["A smile makeover means the same white teeth for everyone.", "A good design follows your face, your lips and what you want."], ["It always needs a lot of drilling.", "Some plans need little or no preparation; it depends on the case."]],
      sb: ["This patient wanted a smile they felt confident about.", "Worn, uneven front teeth were the main concern."],
      sp: ["We started with a digital smile design and a mock-up, then made the final restorations.", "A step-by-step plan, approved at every stage."],
      sr: ["A new smile designed around their face.", "The final result, matched to the plan they approved."],
      u: ["Plan it, preview it, then smile 😁", "The smile that looks like you 🎨"]},
    ar: {N: "تصميم الابتسامة", n: "تصميم الابتسامة", ha: "بعد تصميم الابتسامة: حافظوا عليها 📝",
      hp: ["تصميم الابتسامة بيبدأ بخطة: صور، ونِسَب، واللي انتو عايزينه.", "تصميم الابتسامة يعني نخطط شكل وطول ولون السنان على مقاس الوش."],
      hf: ["نفسكم في ضحكة جديدة؟ البداية بكلام بسيط 😊", "تصميم الابتسامة فيه إيه؟ تعالوا نفصّصه 💬"],
      hu: ["خطة ضحكتكم الجديدة خطوة بخطوة ✨", "متصممة على وشّكم، مش منقولة من كتالوج 🎨"],
      f: ["التخطيط بيبدأ بالصور وتصميم الابتسامة الديجيتال.", "الموك أب بيخلّيكم تشوفوا الشكل الجديد قبل أي شغل نهائي.", "ممكن يجمع تبييض، وفينير، وتركيبات، وتظبيط لثة، أو تقويم.", "كل خطة على مقاس صاحبها: الاختيار المناسب على حسب السنان واللثة."],
      w: ["سنان مش متساوية في الشكل أو الحجم أو اللون، أو أطراف متآكلة، أو فراغات.", "لو بتداروا ضحكتكم في الصور، الاستشارة خطوة أولى كويسة."],
      a: ["بلاش تقطعوا حاجات ناشفة بالفينير أو التركيبات.", "خليكم على التنضيف والكشف الدوري علشان تحافظوا على الشغل.", "البسوا الواقي الليلي لو الدكتور نصح بيه."],
      m: [["تصميم الابتسامة يعني نفس السنان البيضا لكل الناس.", "التصميم الكويس بيمشي مع الوش والشفايف واللي انتو عايزينه."], ["لازم برد كتير للسنان.", "في خطط محتاجة برد بسيط أو مفيش خالص، على حسب الحالة."]],
      sb: ["الحالة دي كانت عايزة ضحكة تحس معاها بثقة.", "السنان الأمامية المتآكلة والمش متساوية كانت المشكلة الأساسية."],
      sp: ["بدأنا بتصميم ديجيتال وموك أب، وبعدين عملنا الشغل النهائي.", "خطة خطوة بخطوة، وكل مرحلة بموافقة."],
      sr: ["ضحكة جديدة متصممة على مقاس الوش.", "النتيجة النهائية زي الخطة اللي اتوافق عليها."],
      u: ["خطّطوا، شوفوها، واضحكوا 😁", "الضحكة اللي تشبهكم 🎨"]},
  },
};

// Tip of the day: [title, body] in each language
const CW_TIPS = [
  {en: ["Brush for 2 minutes, twice a day.", "Set a timer or play a song: most people stop long before 2 minutes."], ar: ["اغسلوا سنانكم دقيقتين، مرتين في اليوم.", "شغّلوا تايمر أو أغنية: ناس كتير بتبطّل قبل الدقيقتين بكتير."]},
  {en: ["Spit, don't rinse.", "After brushing, spit out the extra toothpaste but skip the water rinse, so the fluoride keeps working longer."], ar: ["تِفّوا، ومتتمضمضوش.", "بعد الفرشاة تِفّوا المعجون الزيادة من غير مضمضة بالمية، علشان الفلورايد يفضل شغال وقت أطول."]},
  {en: ["Clean between your teeth every day.", "Floss or interdental brushes reach where a toothbrush can't."], ar: ["نضّفوا بين سنانكم كل يوم.", "الخيط أو الفرشاة الصغيرة بيوصلوا للأماكن اللي الفرشاة العادية مبتوصلهاش."]},
  {en: ["Change your toothbrush every 3 months.", "Or sooner, if the bristles are frayed."], ar: ["غيّروا الفرشاة كل ٣ شهور.", "أو بدري عن كده لو الشعيرات اتفرتكت."]},
  {en: ["When you eat sugar matters as much as how much.", "Sipping sweet drinks all day keeps your teeth under acid attack. Keep sweets with meals."], ar: ["إمتى بتاكلوا السكر مهم زي كميته بالظبط.", "شرب الحاجات المسكّرة طول اليوم بيخلّي السنان تحت هجوم الأحماض. خلّوا الحلو مع الوجبات."]},
  {en: ["Bleeding gums are not normal.", "It's often the first sign of gum inflammation. Don't stop brushing; book a check-up."], ar: ["نزيف اللثة مش طبيعي.", "غالبًا ده أول علامة لالتهاب اللثة. متبطّلوش الفرشاة، واحجزوا كشف."]},
  {en: ["Wear a mouthguard for contact sports.", "Football, boxing, basketball: a mouthguard helps protect teeth from breaking."], ar: ["البسوا واقي سنان في الرياضات العنيفة.", "كورة، ملاكمة، باسكت: الواقي بيساعد يحمي السنان من الكسر."]},
  {en: ["Knocked-out adult tooth? Act fast.", "Hold it by the crown, not the root, rinse it gently, keep it in milk and see a dentist right away."], ar: ["سنة دايمة وقعت من خبطة؟ اتحركوا بسرعة.", "امسكوها من فوق مش من الجذر، اشطفوها بالراحة، حطّوها في لبن، وروحوا لدكتور الأسنان فورًا."]},
  {en: ["Clean your tongue too.", "Bacteria on the tongue are a common cause of bad breath."], ar: ["نضّفوا لسانكم كمان.", "البكتيريا اللي على اللسان سبب شائع لريحة البق."]},
  {en: ["A check-up every 6 months.", "Many problems are easier to treat when they're found early."], ar: ["كشف كل ٦ شهور.", "مشاكل كتير بتبقى أسهل في العلاج لما تتكشف بدري."]},
  {en: ["Your teeth are not tools.", "Opening bottles or bags with your teeth can chip them."], ar: ["سنانكم مش عِدّة.", "فتح الأزايز أو الأكياس بالسنان ممكن يكسرها."]},
  {en: ["Grinding your teeth at night?", "Worn edges or a sore jaw in the morning can be signs. Ask your dentist about a night guard."], ar: ["بتجزّوا على سنانكم بالليل؟", "سنان شكلها متآكل أو وجع في الفك الصبح ممكن يبقوا علامات. اسألوا الدكتور على الواقي الليلي."]},
  {en: ["Water is the best drink for your teeth.", "Between meals, choose water over juice or fizzy drinks."], ar: ["المية أحسن مشروب لسنانكم.", "بين الوجبات، اختاروا المية بدل العصير أو الحاجة الساقعة."]},
  {en: ["Pregnant? Look after your gums.", "Hormone changes can make gums bleed more. A dental check-up during pregnancy is usually safe and helpful; tell your dentist you're pregnant."], ar: ["حامل؟ خلّي بالك من لثتك.", "تغيّر الهرمونات ممكن يخلّي اللثة تنزل دم أكتر. الكشف عند دكتور الأسنان أثناء الحمل غالبًا آمن ومفيد، وبلّغي الدكتور إنك حامل."]},
  {en: ["Smoking stains teeth and harms gums.", "It also slows healing after treatment. Quitting helps your gums and your whole body."], ar: ["التدخين بيبقّع السنان ويضر اللثة.", "وكمان بيأخّر الالتئام بعد أي علاج. التبطيل بيفرق مع اللثة ومع الجسم كله."]},
];
const CW_TIP = {
  en: {N: "Tip of the day", n: "healthy teeth", lab: "Tip of the day", list: "3 quick tips for healthier teeth 👇", fr: "Small habit, big difference 💙", fun: "Quick dental tip, no lecture, promise 😄", more: "One more:"},
  ar: {N: "نصيحة النهارده", n: "صحة السنان", lab: "نصيحة النهارده", list: "٣ نصايح سريعة لسنان أصح 👇", fr: "عادة صغيرة، وفرق كبير 💙", fun: "نصيحة سريعة ومن غير محاضرة، وعد 😄", more: "وكمان:"},
};

// Hooks that fit any treatment ({N} / {n} = its names)
const CW_GEN = {
  en: {pro: ["{N}: what it is and why it matters.", "How we approach {n} at our clinic.", "{N}, step by step."],
    friendly: ["Thinking about {n}? Let's talk 😊", "A quick chat about {n} 💬", "You asked, we answer: {n} 🙌"],
    fun: ["Dentist mode: ON. Today's topic: {n} 🦷", "Story time, {n} edition 😄", "Let's make {n} less mysterious 🕵️"],
    story: ["Before → after: {N} 🦷", "Every smile has a story. Here's this one ✨", "Watch the change till the end 👀"],   // plain arrows stay when emoji are off
    list: "{k} things to know about {n} 👇", myth: "Myth or fact? {N} edition 🤔",
    before: "Before:", did: "What we did:", after: "After:", mythL: "❌ Myth:", factL: "✅ Fact:", tipL: "💡 Tip:"},
  ar: {pro: ["{N}: يعني إيه وليه مهم.", "إزاي بنتعامل مع {n} في عيادتنا.", "{N} خطوة بخطوة."],
    friendly: ["بتفكروا في {n}؟ تعالوا نتكلم 😊", "كلمتين كده عن {n} 💬", "سألتونا كتير عن {n}، ودي الإجابة 🙌"],
    fun: ["وضع الدكتور: اشتغل. موضوع النهارده: {n} 🦷", "حكاية النهارده عن {n} 😄", "تعالوا نفك لغز {n} 🕵️"],
    story: ["قبل ← بعد: {N} 🦷", "كل ضحكة وراها حكاية، ودي حكاية النهارده ✨", "شوفوا الفرق للآخر 👀"],   // ← : Arabic reads right to left
    list: "{k} حاجات لازم تعرفوها عن {n} 👇", myth: "حقيقة ولا خرافة؟ {N} 🤔",
    before: "قبل:", did: "اللي عملناه:", after: "بعد:", mythL: "❌ خرافة:", factL: "✅ الحقيقة:", tipL: "💡 نصيحة:"},
};

// Calls to action per tone
const CW_CTA = {
  en: {pro: ["Book your consultation: send us a message.", "To book an assessment, contact us on WhatsApp.", "Questions about {n}? Our team is happy to help."],
    friendly: ["Got a question? Send it our way 💬", "Tag a friend who needs to see this 👇", "Book your visit, we'd love to see you 😊"],
    fun: ["Your teeth called. They want an appointment 📞", "Tag the friend who's been avoiding the dentist 👀", "Slide into our DMs (teeth talk only) 😁"],
    edu: ["Save this post for later 📌", "Share it with someone who needs it 🔁", "Got a question? Ask it in the comments 👇"],
    story: ["Wondering if this suits your case? Book a consultation.", "Every case is different: book an assessment to know your options.", "Message us to talk about your smile."]},
  ar: {pro: ["للحجز والاستشارة ابعتولنا رسالة.", "للحجز كلّمونا على واتساب.", "عندكم سؤال عن {n}؟ فريقنا موجود يساعدكم."],
    friendly: ["عندكم سؤال؟ ابعتوهولنا 💬", "منشنوا حد محتاج يشوف البوست ده 👇", "احجزوا ميعادكم، ومستنيينكم 😊"],
    fun: ["سنانكم بتتصل… عايزة ميعاد 📞", "منشنوا صاحبكم اللي بقاله سنين مزارش دكتور أسنان 👀", "كلّمونا في الرسايل، احنا مبنعضّش 😁"],
    edu: ["احفظوا البوست علشان ترجعوله 📌", "شيروه لحد محتاجه 🔁", "عندكم سؤال؟ اكتبوه في الكومنتات 👇"],
    story: ["عايزين تعرفوا لو ده ينفع لحالتكم؟ احجزوا استشارة.", "كل حالة ليها خطتها: احجزوا كشف وتعرفوا الاختيارات المناسبة.", "ابعتولنا ونتكلم عن ضحكتكم."]},
};
const CW_DISC = {en: "Real patient · results vary", ar: "حالة حقيقية · النتايج بتختلف من شخص للتاني"};
const CW_INFO = {en: "General information only · ask your dentist about your own case", ar: "معلومات عامة · اسألوا دكتوركم عن حالتكم"};
const CW_LAB = {en: {wa: "WhatsApp", follow: "Follow us"}, ar: {wa: "واتساب", follow: "تابعونا"}};

/* ---------- hashtags ---------- */
const CW_TAGS = {
  big: {en: ['#dentist', '#dentistry', '#dental', '#teeth', '#smile', '#dentalcare', '#oralhealth', '#dentalclinic', '#healthyteeth', '#dentalhealth', '#dentistsofinstagram', '#instadentist'],
    ar: ['#دكتور_اسنان', '#طب_الاسنان', '#اسنان', '#عيادة_اسنان', '#ابتسامة', '#صحة_الفم', '#طبيب_اسنان', '#صحة_الاسنان']},
  rct: {en: ['#rootcanal', '#rootcanaltreatment', '#endodontics', '#endo', '#savethetooth', '#toothpain', '#rct'], ar: ['#حشو_عصب', '#علاج_العصب', '#حشو_العصب', '#الم_الاسنان', '#علاج_الجذور']},
  implant: {en: ['#dentalimplants', '#dentalimplant', '#implantdentistry', '#implants', '#missingteeth', '#implantology'], ar: ['#زراعة_الاسنان', '#زراعة_اسنان', '#زرع_الاسنان', '#تعويض_الاسنان', '#زرعة_اسنان']},
  crown: {en: ['#dentalcrown', '#dentalcrowns', '#zirconia', '#emax', '#prosthodontics', '#crownandbridge'], ar: ['#تركيبات_الاسنان', '#تلبيس_الاسنان', '#زيركون', '#ايماكس', '#تركيبات_زيركون', '#كراون']},
  veneers: {en: ['#veneers', '#porcelainveneers', '#emaxveneers', '#compositeveneers', '#smiledesign', '#cosmeticdentistry'], ar: ['#فينير', '#عدسات_الاسنان', '#ابتسامة_هوليود', '#تجميل_الاسنان', '#فينير_ايماكس']},
  filling: {en: ['#dentalfilling', '#compositefilling', '#cavity', '#toothdecay', '#restorativedentistry', '#composite'], ar: ['#حشو_تجميلي', '#حشو_الاسنان', '#تسوس_الاسنان', '#حشو_ابيض', '#حشو_كومبوزيت']},
  whitening: {en: ['#teethwhitening', '#whiteteeth', '#whitening', '#brightsmile', '#cosmeticdentistry', '#smilebright'], ar: ['#تبييض_الاسنان', '#تبييض_اسنان', '#اسنان_بيضاء', '#ابتسامة_مشرقة', '#تجميل_الاسنان']},
  scaling: {en: ['#teethcleaning', '#dentalcleaning', '#scaling', '#tartar', '#gumhealth', '#oralhygiene', '#dentalhygiene'], ar: ['#تنظيف_الاسنان', '#ازالة_الجير', '#جير_الاسنان', '#صحة_اللثة', '#تلميع_الاسنان']},
  ortho: {en: ['#orthodontics', '#braces', '#clearaligners', '#aligners', '#straightteeth', '#bracesoff'], ar: ['#تقويم_الاسنان', '#تقويم_شفاف', '#تقويم', '#تقويم_اسنان', '#تقويم_معدني']},
  extraction: {en: ['#toothextraction', '#wisdomteeth', '#wisdomtooth', '#oralsurgery', '#extraction'], ar: ['#خلع_الاسنان', '#ضرس_العقل', '#خلع_ضرس_العقل', '#جراحة_الفم', '#خلع_جراحي']},
  kids: {en: ['#pediatricdentistry', '#kidsdentist', '#kidsteeth', '#babyteeth', '#kidsdental', '#happykids'], ar: ['#اسنان_الاطفال', '#طب_اسنان_الاطفال', '#صحة_اسنان_الاطفال', '#اطفال', '#طفلي']},
  makeover: {en: ['#smilemakeover', '#smiledesign', '#cosmeticdentistry', '#hollywoodsmile', '#digitalsmiledesign', '#newsmile'], ar: ['#تصميم_الابتسامة', '#ابتسامة_هوليود', '#تجميل_الاسنان', '#هوليود_سمايل', '#ابتسامة_جديدة']},
  tip: {en: ['#dentaltips', '#oralhealthtips', '#dentaleducation', '#toothbrushing', '#flossing', '#healthysmile'], ar: ['#نصائح_الاسنان', '#العناية_بالاسنان', '#نصيحة_اليوم', '#صحة_الفم_والاسنان', '#فرشاة_الاسنان']},
  story: {en: ['#beforeandafter', '#dentalbeforeandafter'], ar: ['#قبل_وبعد', '#قبل_و_بعد']},
};
// cities: [english tag, arabic tag, country, English name, Arabic name, other spellings…]
const CW_CITIES = [
  ['cairo', 'القاهرة', 'eg', 'Cairo', 'القاهرة', 'el cairo', 'قاهرة'], ['giza', 'الجيزة', 'eg', 'Giza', 'الجيزة', 'gizeh', 'جيزة'],
  ['alexandria', 'اسكندرية', 'eg', 'Alexandria', 'الإسكندرية', 'alex', 'alexandria egypt', 'اسكندرية'],
  ['mansoura', 'المنصورة', 'eg', 'Mansoura', 'المنصورة', 'el mansoura', 'mansourah', 'منصورة'], ['tanta', 'طنطا', 'eg', 'Tanta', 'طنطا'],
  ['zagazig', 'الزقازيق', 'eg', 'Zagazig', 'الزقازيق', 'زقازيق'], ['mahalla', 'المحلة', 'eg', 'El Mahalla', 'المحلة الكبرى', 'mahalla el kubra', 'el mahalla el kubra', 'المحلة', 'محلة'],
  ['shebinelkom', 'شبين_الكوم', 'eg', 'Shebin El Kom', 'شبين الكوم', 'shibin el kom', 'shebin'], ['benha', 'بنها', 'eg', 'Benha', 'بنها', 'banha'],
  ['ismailia', 'الاسماعيلية', 'eg', 'Ismailia', 'الإسماعيلية', 'اسماعيلية'], ['portsaid', 'بورسعيد', 'eg', 'Port Said', 'بورسعيد', 'بور سعيد'],
  ['suez', 'السويس', 'eg', 'Suez', 'السويس'], ['damietta', 'دمياط', 'eg', 'Damietta', 'دمياط', 'new damietta', 'دمياط الجديدة'],
  ['kafrelsheikh', 'كفر_الشيخ', 'eg', 'Kafr El Sheikh', 'كفر الشيخ'], ['damanhour', 'دمنهور', 'eg', 'Damanhour', 'دمنهور'],
  ['fayoum', 'الفيوم', 'eg', 'Fayoum', 'الفيوم', 'faiyum', 'fayum'], ['benisuef', 'بني_سويف', 'eg', 'Beni Suef', 'بني سويف'],
  ['minya', 'المنيا', 'eg', 'Minya', 'المنيا', 'minia', 'el minya'], ['assiut', 'اسيوط', 'eg', 'Assiut', 'أسيوط', 'asyut'],
  ['sohag', 'سوهاج', 'eg', 'Sohag', 'سوهاج'], ['qena', 'قنا', 'eg', 'Qena', 'قنا'], ['luxor', 'الاقصر', 'eg', 'Luxor', 'الأقصر'],
  ['aswan', 'اسوان', 'eg', 'Aswan', 'أسوان'], ['hurghada', 'الغردقة', 'eg', 'Hurghada', 'الغردقة'], ['sharmelsheikh', 'شرم_الشيخ', 'eg', 'Sharm El Sheikh', 'شرم الشيخ', 'sharm'],
  ['6october', 'اكتوبر', 'eg', '6th of October', '6 أكتوبر', '6 october', '6th october', 'october', 'october city', '6 اكتوبر', 'اكتوبر', 'السادس من اكتوبر'],
  ['sheikhzayed', 'الشيخ_زايد', 'eg', 'Sheikh Zayed', 'الشيخ زايد', 'zayed', 'زايد'],
  ['newcairo', 'التجمع_الخامس', 'eg', 'New Cairo', 'التجمع الخامس', 'التجمع', 'fifth settlement', 'tagamoa', 'el tagamoa', 'القاهرة الجديدة'],
  ['nasrcity', 'مدينة_نصر', 'eg', 'Nasr City', 'مدينة نصر'], ['maadi', 'المعادي', 'eg', 'Maadi', 'المعادي', 'el maadi'],
  ['heliopolis', 'مصر_الجديدة', 'eg', 'Heliopolis', 'مصر الجديدة'], ['obour', 'العبور', 'eg', 'El Obour', 'العبور', 'el obour'],
  ['shorouk', 'الشروق', 'eg', 'El Shorouk', 'الشروق', 'shorouk city'], ['madinaty', 'مدينتي', 'eg', 'Madinaty', 'مدينتي'],
  ['10thoframadan', 'العاشر_من_رمضان', 'eg', '10th of Ramadan', 'العاشر من رمضان', '10th of ramadan city', 'العاشر'],
  ['matrouh', 'مطروح', 'eg', 'Marsa Matrouh', 'مرسى مطروح', 'marsa matruh', 'مطروح'], ['mokattam', 'المقطم', 'eg', 'Mokattam', 'المقطم'],
  ['dokki', 'الدقي', 'eg', 'Dokki', 'الدقي'], ['mohandessin', 'المهندسين', 'eg', 'Mohandessin', 'المهندسين'], ['zamalek', 'الزمالك', 'eg', 'Zamalek', 'الزمالك'],
  ['helwan', 'حلوان', 'eg', 'Helwan', 'حلوان'], ['shubra', 'شبرا', 'eg', 'Shubra', 'شبرا'], ['haram', 'الهرم', 'eg', 'Haram', 'الهرم', 'el haram'],
  ['faisal', 'فيصل', 'eg', 'Faisal', 'فيصل'], ['smouha', 'سموحة', 'eg', 'Smouha', 'سموحة'],
  ['riyadh', 'الرياض', 'sa', 'Riyadh', 'الرياض'], ['jeddah', 'جدة', 'sa', 'Jeddah', 'جدة', 'jedda'], ['dammam', 'الدمام', 'sa', 'Dammam', 'الدمام'],
  ['khobar', 'الخبر', 'sa', 'Al Khobar', 'الخبر', 'al khobar'], ['makkah', 'مكة', 'sa', 'Makkah', 'مكة', 'mecca', 'مكة المكرمة'],
  ['madinah', 'المدينة_المنورة', 'sa', 'Madinah', 'المدينة المنورة', 'medina'], ['taif', 'الطائف', 'sa', 'Taif', 'الطائف'], ['abha', 'ابها', 'sa', 'Abha', 'أبها'],
  ['tabuk', 'تبوك', 'sa', 'Tabuk', 'تبوك'], ['buraydah', 'بريدة', 'sa', 'Buraydah', 'بريدة', 'buraidah'], ['qassim', 'القصيم', 'sa', 'Qassim', 'القصيم'],
  ['hail', 'حائل', 'sa', 'Hail', 'حائل'], ['jazan', 'جازان', 'sa', 'Jazan', 'جازان', 'jizan'], ['najran', 'نجران', 'sa', 'Najran', 'نجران'],
  ['alahsa', 'الاحساء', 'sa', 'Al Ahsa', 'الأحساء', 'ahsa', 'al hasa'], ['yanbu', 'ينبع', 'sa', 'Yanbu', 'ينبع'],
  ['dubai', 'دبي', 'ae', 'Dubai', 'دبي'], ['abudhabi', 'ابوظبي', 'ae', 'Abu Dhabi', 'أبوظبي', 'ابو ظبي'], ['sharjah', 'الشارقة', 'ae', 'Sharjah', 'الشارقة'],
  ['ajman', 'عجمان', 'ae', 'Ajman', 'عجمان'], ['alain', 'العين', 'ae', 'Al Ain', 'العين'], ['rak', 'راس_الخيمة', 'ae', 'Ras Al Khaimah', 'رأس الخيمة', 'ras al khaimah'],
  ['fujairah', 'الفجيرة', 'ae', 'Fujairah', 'الفجيرة'],
  ['kuwait', 'الكويت', 'kw', 'Kuwait', 'الكويت', 'kuwait city'], ['doha', 'الدوحة', 'qa', 'Doha', 'الدوحة'], ['manama', 'المنامة', 'bh', 'Manama', 'المنامة'],
  ['muscat', 'مسقط', 'om', 'Muscat', 'مسقط'], ['amman', 'عمان', 'jo', 'Amman', 'عمّان'], ['irbid', 'اربد', 'jo', 'Irbid', 'إربد'],
  ['baghdad', 'بغداد', 'iq', 'Baghdad', 'بغداد'], ['erbil', 'اربيل', 'iq', 'Erbil', 'أربيل'], ['basra', 'البصرة', 'iq', 'Basra', 'البصرة'], ['mosul', 'الموصل', 'iq', 'Mosul', 'الموصل'],
  ['beirut', 'بيروت', 'lb', 'Beirut', 'بيروت'], ['casablanca', 'الدار_البيضاء', 'ma', 'Casablanca', 'الدار البيضاء', 'كازابلانكا'],
  ['rabat', 'الرباط', 'ma', 'Rabat', 'الرباط'], ['marrakech', 'مراكش', 'ma', 'Marrakech', 'مراكش', 'marrakesh'],
  ['tripoli', 'طرابلس', 'ly', 'Tripoli', 'طرابلس'], ['benghazi', 'بنغازي', 'ly', 'Benghazi', 'بنغازي'], ['khartoum', 'الخرطوم', 'sd', 'Khartoum', 'الخرطوم'],
  ['tunis', 'تونس', 'tn', 'Tunis', 'تونس'], ['algiers', 'الجزائر', 'dz', 'Algiers', 'الجزائر'], ['damascus', 'دمشق', 'sy', 'Damascus', 'دمشق'],
  ['aleppo', 'حلب', 'sy', 'Aleppo', 'حلب'], ['gaza', 'غزة', 'ps', 'Gaza', 'غزة'], ['ramallah', 'رام_الله', 'ps', 'Ramallah', 'رام الله'],
];
const CW_COUNTRY = {eg: [['#egypt', '#egyptdentist'], ['#مصر', '#دكتور_اسنان_مصر']], sa: [['#saudiarabia', '#ksa'], ['#السعودية', '#دكتور_اسنان_السعودية']],
  ae: [['#uae', '#uaedentist'], ['#الامارات']], kw: [['#kuwait', '#q8'], ['#الكويت']], qa: [['#qatar'], ['#قطر']], bh: [['#bahrain'], ['#البحرين']],
  om: [['#oman'], ['#سلطنة_عمان']], jo: [['#jordan'], ['#الاردن']], iq: [['#iraq'], ['#العراق']], lb: [['#lebanon'], ['#لبنان']], ma: [['#morocco'], ['#المغرب']],
  ly: [['#libya'], ['#ليبيا']], sd: [['#sudan'], ['#السودان']], tn: [['#tunisia'], ['#تونس']], dz: [['#algeria'], ['#الجزائر']], sy: [['#syria'], ['#سوريا']],
  ps: [['#palestine'], ['#فلسطين']]};

/* ---------- small helpers ---------- */
function cwRng(seed) { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function cwDeck(arr, rnd) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const cwHash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 };
const cwFill = (s, c, k) => String(s).replace(/\{N\}/g, c.N).replace(/\{n\}/g, c.n).replace(/\{k\}/g, k);
const CW_KEY = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'];
const CW_DIG = {ar: ['١', '٢', '٣', '٤', '٥'], en: ['1', '2', '3', '4', '5']};
const cwNum = (L, i, emoji) => emoji ? CW_KEY[i] : CW_DIG[L][i] + (L === 'ar' ? '-' : '.');
const cwK = (L, k) => L === 'ar' ? CW_DIG.ar[k - 1] : String(k);
// emoji off: drop pictographs, variation selectors, joiners and keycap marks, then tidy the spaces they leave
function cwStrip(s) {
  return s.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}]/gu, '').replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
}
const cwAr = s => /[\u0600-\u06FF]/.test(s);
const cwNormAr = s => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const cwNorm = s => cwNormAr(String(s || '').toLowerCase()).replace(/^(el|al)[\s-]+/, '').replace(/^ال/, '').replace(/[\s\-_.'’,]+/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
// the city as typed → its tags and display names (known cities in both languages; otherwise built from what was typed)
function cwCity(s) {
  s = String(s || '').trim(); if (!s) return null;
  const k = cwNorm(s);
  for (const c of CW_CITIES) {
    const keys = [c[0], c[1], c[3], c[4], ...c.slice(5)].map(cwNorm);
    if (keys.includes(k)) return {en: c[0], ar: c[1], cc: c[2], dEn: c[3], dAr: c[4]};
  }
  const tagAr = cwAr(s) ? cwNormAr(s).replace(/ه$/, 'ة').replace(/[^\u0600-\u06FF0-9\s_]/g, '').trim().replace(/\s+/g, '_') : '';
  const tagEn = cwAr(s) ? '' : s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return {en: tagEn, ar: tagAr, cc: '', dEn: s, dAr: s};
}
function cwBrandTag(name) {
  name = String(name || '').trim(); if (!name) return '';
  if (cwAr(name)) { const t = cwNormAr(name).replace(/[^\u0600-\u06FF0-9\s_]/g, '').trim().replace(/\s+/g, '_'); return t ? '#' + t : '' }
  const t = name.toLowerCase().replace(/[^a-z0-9]/g, ''); return t.length > 2 ? '#' + t : '';
}
const cwLangs = l => l === 'both' ? ['ar', 'en'] : [l === 'ar' ? 'ar' : 'en'];

/* ---------- captions ----------
   o: {treat, tone, lang ('en'|'ar'|'both'), len ('short'|'normal'|'long'), emoji, seed, disc, info, clinic, city, wa, handle}
   returns three variations: [{parts: [{L, text}], text}], text = the whole caption ready to paste */
function cwBody(o, L, vi) {
  const tone = o.tone === 'story' && o.treat === 'tip' ? 'friendly' : o.tone, G = CW_GEN[L], len = o.len || 'normal';
  const rnd = cwRng(cwHash(o.treat + '|' + tone) ^ (o.seed * 2654435761));   // no language in the seed: the two blocks of "both" say the same thing
  if (o.treat === 'tip') return cwTipBody(o, L, vi, tone, rnd);
  // facts move two places per variation, so the three variations share as few as possible
  const c = CW_C[o.treat][L], pick = (arr, i) => arr[(arr === f ? vi + i : i) % arr.length], dot = o.emoji === false ? '• ' : '✔️ ';
  const D = k => cwDeck(c[k], rnd);
  const f = D('f'), w = D('w'), a = D('a'), m = D('m'), sb = D('sb'), sp = D('sp'), sr = D('sr'), u = D('u');
  const hooks = {pro: cwDeck(c.hp.concat(G.pro.map(s => cwFill(s, c))), rnd), friendly: cwDeck(c.hf.concat(G.friendly.map(s => cwFill(s, c))), rnd),
    fun: cwDeck(c.hu.concat(G.fun.map(s => cwFill(s, c))), rnd), story: cwDeck(G.story.map(s => cwFill(s, c)), rnd)};
  const L1 = [], add = s => { if (s) L1.push(s) }, sh = len === 'short', lg = len === 'long', v = vi % 3;
  if (tone === 'pro') {
    add(pick(hooks.pro, vi));
    if (v === 0) { add(sh ? pick(f, vi) : pick(f, vi) + ' ' + pick(f, vi + 1)); if (!sh) add(pick(w, vi)); if (lg) add(pick(f, vi + 2)) }
    else if (v === 1) { add(pick(w, vi)); if (!sh) add(pick(f, vi)); if (lg) add(G.tipL + ' ' + pick(a, vi)) }
    else { const n = sh ? 2 : lg ? 4 : 3; add(Array.from({length: n}, (_, i) => dot + pick(f, vi + i)).join('\n')) }
  } else if (tone === 'friendly') {
    add(pick(hooks.friendly, vi));
    if (v === 0) { add(pick(f, vi)); if (!sh) add(G.tipL + ' ' + pick(a, vi)); if (lg) add(pick(w, vi)) }
    else if (v === 1) { add(pick(w, vi)); if (!sh) add(pick(f, vi)); if (lg) add(G.tipL + ' ' + pick(a, vi + 1)) }
    else { add(pick(u, vi) + (sh ? '' : ' ' + pick(f, vi + 1))); if (lg) add(pick(w, vi + 1)) }
  } else if (tone === 'fun') {
    add(pick(hooks.fun, vi));
    if (v === 0) { add(pick(u, vi)); if (!sh) add(pick(f, vi)); if (lg) add(G.tipL + ' ' + pick(a, vi)) }
    else if (v === 1) { add(pick(f, vi)); if (!sh) add(pick(u, vi + 1)); if (lg) add(pick(w, vi)) }
    else { add(pick(w, vi)); if (!sh) add(pick(u, vi + 1)); if (lg) add(pick(f, vi + 1)) }
  } else if (tone === 'edu') {
    if (v === 0) { const n = sh ? 2 : lg ? 4 : 3; add(cwFill(G.list, c, cwK(L, n))); add(Array.from({length: n}, (_, i) => cwNum(L, i, o.emoji) + ' ' + pick(f, vi + i)).join('\n')) }
    else if (v === 1) { add(cwFill(G.myth, c)); const n = sh ? 1 : 2; add(Array.from({length: n}, (_, i) => G.mythL + ' ' + pick(m, vi + i)[0] + '\n' + G.factL + ' ' + pick(m, vi + i)[1]).join('\n\n')); if (lg) add(pick(f, vi)) }
    else { const n = sh ? 2 : 3; add(c.ha); add(Array.from({length: n}, (_, i) => cwNum(L, i, o.emoji) + ' ' + pick(a, vi + i)).join('\n')); if (lg) add(pick(w, vi)) }
  } else {   // before / after story
    if (v === 0) { add(pick(hooks.story, vi)); add([G.before + ' ' + pick(sb, vi), G.did + ' ' + pick(sp, vi), G.after + ' ' + pick(sr, vi)].join('\n')) }
    else if (v === 1) { add(pick(sb, vi)); if (!sh) add(pick(sp, vi)); add(pick(sr, vi) + ' ✨') }
    else { add(pick(hooks.story, vi)); add(['😟 ' + pick(sb, vi + 1), '🦷 ' + pick(sp, vi), '😁 ' + pick(sr, vi)].join('\n')) }
    if (lg) add(pick(f, vi));
  }
  return L1.join('\n\n');
}
function cwTipBody(o, L, vi, tone, rnd) {
  const P = CW_TIP[L], tips = cwDeck(CW_TIPS, rnd).map(t => t[L]), len = o.len || 'normal', sh = len === 'short', lg = len === 'long', t = tips[vi % tips.length];
  const L1 = [], add = s => { if (s) L1.push(s) };
  if (tone === 'edu') {
    const n = sh ? 2 : lg ? 4 : 3, off = vi * n;
    add(P.list.replace(L === 'ar' ? '٣' : '3', cwK(L, n)));
    add(Array.from({length: n}, (_, i) => { const x = tips[(off + i) % tips.length]; return cwNum(L, i, o.emoji) + ' ' + x[0] + (sh ? '' : ' ' + x[1]) }).join('\n'));
  } else {
    if (tone === 'pro') add('💡 ' + P.lab + ': ' + t[0]);
    else if (tone === 'fun') { add(P.fun); add(t[0]) }
    else add(t[0] + ' 😊');
    if (!sh) add(t[1]);
    if (tone === 'friendly' && !sh) add(P.fr);
    if (lg) { const x = tips[(vi + 3) % tips.length]; add(P.more + ' ' + x[0] + ' ' + x[1]) }
  }
  return L1.join('\n\n');
}
function cwCtaLine(o, L, k) {
  const tone = o.tone === 'story' && o.treat === 'tip' ? 'friendly' : o.tone, c = o.treat === 'tip' ? CW_TIP[L] : CW_C[o.treat][L];
  const pool = cwDeck(CW_CTA[L][tone], cwRng(cwHash('cta|' + tone) ^ ((o.cseed || 0) * 40503)));
  return cwFill(pool[k % pool.length], c);
}
function cwContact(o, L, both) {
  const out = [], city = cwCity(o.city), cityName = city ? (L === 'ar' && !both ? city.dAr : city.dEn) : '';
  const place = [String(o.clinic || '').trim(), both && city ? (city.dAr === city.dEn ? city.dAr : city.dAr + ' · ' + city.dEn) : cityName].filter(Boolean).join(' · ');
  if (place) out.push('📍 ' + place);
  const wa = String(o.wa || '').trim(); if (wa) out.push('📲 ' + (both ? CW_LAB.ar.wa + ' / ' + CW_LAB.en.wa : CW_LAB[L].wa) + ': ' + wa);
  let h = String(o.handle || '').trim().replace(/\s+/g, ''); if (h) { if (h[0] !== '@') h = '@' + h; out.push('📷 ' + (both ? CW_LAB.ar.follow + ' / ' + CW_LAB.en.follow : CW_LAB[L].follow) + ': ' + h) }
  return out.join('\n');
}
function cwCaptions(o) {
  const Ls = cwLangs(o.lang), both = Ls.length > 1, out = [];
  for (let vi = 0; vi < 3; vi++) {
    const parts = Ls.map(L => {
      let t = cwBody(o, L, vi) + '\n\n' + cwCtaLine(o, L, vi);
      if (!both) { const c = cwContact(o, L, false); if (c) t += '\n\n' + c }
      const notes = [o.disc ? CW_DISC[L] : '', o.info ? CW_INFO[L] : ''].filter(Boolean);
      if (notes.length) t += '\n\n' + notes.join('\n');
      return {L, text: o.emoji === false ? cwStrip(t) : t};
    });
    if (both) { const c = cwContact(o, 'en', true); if (c) parts.push({L: 'both', text: o.emoji === false ? cwStrip(c) : c}) }
    const lp = parts.filter(p => p.L !== 'both'), ct = parts.find(p => p.L === 'both');
    out.push({parts, text: lp.map(p => p.text).join('\n\n— — —\n\n') + (ct ? '\n\n' + ct.text : '')});
  }
  return out;
}

/* ---------- hashtags: treatment tags first, then the city, the big general tags and the clinic's own tag ---------- */
function cwHashtags(o, count, drop) {
  const Ls = cwLangs(o.lang), rnd = cwRng(cwHash('tags|' + o.treat + '|' + o.lang) ^ ((o.hseed || 0) * 2246822519));
  const top = (l, k) => cwDeck(l.slice(0, k), rnd).concat(cwDeck(l.slice(k), rnd));
  const mix = (en, ar, k = 0) => { const E = top(en || [], k), A = top(ar || [], k), r = []; const n = Math.max(E.length, A.length);
    for (let i = 0; i < n; i++) { if (Ls.includes('ar') && A[i]) r.push(A[i]); if (Ls.includes('en') && E[i]) r.push(E[i]) } return r };
  const T = CW_TAGS[o.treat] || CW_TAGS.tip, st = o.tone === 'story' && o.treat !== 'tip' ? CW_TAGS.story : {en: [], ar: []};
  // a story leads with one before/after tag (English, the most used), then the treatment's tags; the Arabic one comes after
  // the first two treatment tags, so 5 tags still name the treatment in both languages
  const two = Ls.includes('en') && Ls.includes('ar'), tr = mix(T.en, T.ar, 2);
  const s1 = (Ls.includes('en') ? st.en : st.ar).slice(0, 1), s2 = two ? st.ar.slice(0, 1) : [];
  const sRest = (Ls.includes('en') ? st.en.slice(1) : []).concat(Ls.includes('ar') ? st.ar.slice(1) : []);
  const niche = s1.concat(tr.slice(0, 2), s2, tr.slice(2), sRest), big = mix(CW_TAGS.big.en, CW_TAGS.big.ar, 3);
  const c = cwCity(o.city), city = [];
  if (c) {
    const en = c.en ? ['#' + c.en + 'dentist', '#dentist' + c.en, '#' + c.en] : [], ar = c.ar ? ['#دكتور_اسنان_' + c.ar, '#' + c.ar, '#عيادة_اسنان_' + c.ar] : [];
    for (let i = 0; i < 3; i++) { if (Ls.includes('ar') && ar[i]) city.push(ar[i]); if (Ls.includes('en') && en[i]) city.push(en[i]) }
    const cc = CW_COUNTRY[c.cc]; if (cc) { if (Ls.includes('en')) city.push(...cc[0]); if (Ls.includes('ar')) city.push(...cc[1]) }
    if (!c.en && !c.ar) city.length = 0;
  }
  const brand = cwBrandTag(o.clinic) ? [cwBrandTag(o.clinic)] : [];
  const pools = {n: niche, c: city, b: big, r: brand}, order = 'nncbnrcbnbncbnbcbnbnbnbnbnbnbnbnbnb', out = [], seen = new Set(drop || []);
  let guard = 0;
  while (out.length < count && guard++ < 400) {
    const key = order[out.length % order.length] || 'b';
    let pool = pools[key]; if (!pool.length) pool = pools.n.length ? pools.n : pools.b.length ? pools.b : pools.c.length ? pools.c : pools.r;
    if (!pool.length) { if (!pools.n.length && !pools.b.length && !pools.c.length && !pools.r.length) break; continue }
    const t = pool.shift(); if (!seen.has(t)) { seen.add(t); out.push(t) }
  }
  return out;
}
