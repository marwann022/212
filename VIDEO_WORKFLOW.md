# نظام إنتاج الفيديوهات — 212°F

المرجع المنهجي: [شرح Dan Kieft لصناعة فيديوهات AI](https://www.youtube.com/watch?v=iO9MiefIpVM). نستخدم ترتيب العمل الذي يشرحه: فكرة → أصول مرجعية → لقطات مرتبطة بالمراجع → مسودة → مونتاج. الاتجاه البصري الافتراضي لمحتوى 212°F Franchise هو **فيلم تجاري سينمائي واقعي**: تكوين محسوب، إضاءة احترافية، خامات مقنعة، وحركة كاميرا هادئة.

## قبل توليد أي لقطة

أقدّم ورقة تحضير تتضمن:

1. الفكرة والرسالة والجمهور والمنصة، ثم مدة الفيديو ومقاسه.
2. سيناريو موجز وقائمة لقطات: زمن كل لقطة، ما يحدث، زاوية الكاميرا، النص، والصوت.
3. قائمة المراجع المطلوبة فعلًا بأرقام ثابتة: `CHAR-01` للشخصية عند الحاجة، `ENV-01` للمكان، `PROP-01` للشيء أو المنتج، و`FRAME-01` لكادر البداية. لكل مرجع برومبت كامل واسم ملف مقترح.
4. قرارات الهوية البصرية: كحلي `#253C5F`، أحمر `#D0252A`، وفحمي `#282828` عند ظهور العلامة؛ مع تحديد درجة الإضاءة والتباين وطبيعة العدسة. الشعار الدقيق يُؤخذ من ملفات العلامة.

أراجع المراجع التي يرسلها المستخدم قبل توليد الفيديو. أتحقق من ثبات الملامح والخامات والألوان، وضوح العنصر الأساسي، وسلامة التكوين والمقاس. إذا احتاج مرجع تعديلًا، أرسل برومبت تصحيح محدد. العناصر الموجودة في المشروع نستخدمها بعد مراجعتها بدل طلبها مجددًا.

عندما تكون هناك شخصية متكررة للعلامة، يصبح شيت هويتها المعتمد مرجعًا ثابتًا لكل فيديو لاحق: نفس الوجه والشعر والملابس المميزة، مع شيت منفصل للتعبيرات والحركات المطلوبة في كل قصة. لا نعيد تصميمها مع كل مشهد.

## قوالب المراجع

القوالب التالية تُملأ بالتفاصيل الفعلية لكل فكرة. الهدف أن تكون كل صورة صالحة كمرجع قابل لإعادة الاستخدام، وليست صورة جميلة لمشهد واحد فقط.

### شخصية، عند الحاجة

```text
Create a photorealistic cinematic character reference sheet for [CHAR-01: role]. The same person appears in three clean panels: full-body front view, full-body side view, and close-up portrait. Identity: [age range, face, hair, build, skin tone]. Wardrobe: [exact outfit and accessories]. Keep facial features, body proportions, clothing, and colors identical across panels. Controlled soft studio lighting, neutral mid-gray background, natural skin texture, premium commercial photography. No scene, no other people, no text, no watermark, no stylization or illustration.
```

### مكان

```text
Create ENV-01, a photorealistic cinematic environment reference of [place]. Camera: [angle and framing]. Lighting: [key light, practical lights, time of day]. Materials and fixed details: [details]. Color direction: deep navy, restrained red accents, charcoal neutrals where appropriate to the 212°F brand. Preserve clear negative space at [area] for editorial text. Empty scene: no people, no product, no legible signs, no logos, no watermark. Premium brand-film production design, realistic materials, controlled contrast.
```

### شيء أو منتج

```text
Create PROP-01, a photorealistic product reference sheet of [exact object and defining details]. Show a front three-quarter view and one detail view. Preserve exact silhouette, scale, material, surface finish, color, and any genuine markings in both views. Neutral mid-gray studio background with soft directional light and clean edges. No hands, no scene, no invented text or logos, no watermark.
```

### كادر بداية اللقطة

```text
Using ENV-01 and PROP-01 [and CHAR-01 if present] as exact visual references, create FRAME-01: [shot composition and precise placement]. Keep every referenced shape, material, outfit, and color unchanged. Camera: [shot size, lens feel, angle]. Lighting: [direction and contrast]. Aspect ratio [ratio]. Leave [area] clear for text added later in editing. Photorealistic premium commercial cinematography, natural depth of field, restrained color grade. No text, no new objects, no watermark.
```

للقطة تحتاج حركة أو تحولًا دقيقًا، أطلب أيضًا `FRAME-02` من `FRAME-01` مع وصف التغيير الوحيد المطلوب، مع تثبيت زاوية الكاميرا والعناصر الأخرى.

## من المراجع إلى الفيديو

أثبت خريطة الملفات إلى أرقامها، ثم أكتب برومبت كل لقطة بهذا الترتيب: **هدف اللقطة → المراجع → التكوين والإضاءة → الفعل عبر الزمن → حركة الكاميرا → الصوت → ما يجب أن يظل ثابتًا**. أبدأ بلقطة اختبار قصيرة، أراجعها، ثم أعدل البرومبت أو المرجع المتسبب في المشكلة قبل إنتاج اللقطات الباقية.

أستخدم Remotion لتركيب اللقطات، ضبط التوقيت، إضافة النصوص والشعار بدقة، وتصميم الصوت. المراجع والصور أو الفيديوهات المولدة توفر المشهد السينمائي؛ النصوص والهوية النهائية تظل قابلة للتحرير. أراجع النسخة النهائية بصريًا وسمعيًا على المقاس المطلوب.

التيست الحالي موثق في [MYSTERY_CINEMATIC_BRIEF.md](MYSTERY_CINEMATIC_BRIEF.md).
