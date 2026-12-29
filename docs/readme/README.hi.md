[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | हिन्दी | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# किसी भी GitHub repo के लिए लॉन्च वीडियो

GitHub लिंक पेस्ट करें और MP4 में लॉन्च वीडियो पाएँ, जो आपके ब्राउज़र में ही बनता है।

**आज़माएँ: https://monlex13.github.io/repofilm/**

इस कमांड से Claude Code और Codex के लिए स्किल जोड़ें। सार्वजनिक GitHub प्रोजेक्ट से तीन MP4 बनेंगे। Node.js 22.12+ और Chrome चाहिए।

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![repofilm से बना एक वीडियो](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [रिलीज़ का नमूना देखें](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

GitHub रिलीज़ का लिंक चिपकाएं। पहले तीन अलग-अलग बिंदु बदलें या नोट न होने पर खुद भरें।

`github.com/owner/repo/releases/tag/v1.0.0`

README के लिए 8 सेकंड तक का मूक GIF या पूरा MP4 डाउनलोड करें।

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[एक GitHub Actions वर्कफ़्लो से हर नई रिलीज़ में GIF जोड़ें](../../action/README.md)**

## इस्तेमाल कैसे करें

1. https://monlex13.github.io/repofilm/ खोलें।
2. `github.com/owner/repo` जैसा लिंक पेस्ट करें। `owner/repo` भी चलता है।
3. **Make it** (बनाएँ) दबाएँ। प्रीव्यू लूप में चलता है। रोकने या चलाने के लिए उस पर क्लिक करें।
4. **Wide** (चौड़ा) (1920x1080), **Vertical** (खड़ा) (1080x1920) या **Square** (चौकोर) (1080x1080) चुनें।
5. प्रीव्यू में संगीत सुनने के लिए **Sound** (आवाज़) दबाएँ।
6. **Download MP4** (MP4 डाउनलोड करें) दबाएँ।

`https://monlex13.github.io/repofilm/#owner/repo` सीधे वीडियो खोलता है। **Copy link to this film** (इस वीडियो का लिंक कॉपी करें) यही पता कॉपी करता है।

## वीडियो में क्या-क्या आता है

अगर repo आपका है, तो repo और उसके README को बेहतर करके आप उसका वीडियो बेहतर कर सकते हैं।

| सीन | कहाँ से आता है | कब दिखता है |
|---|---|---|
| नाम | repo का नाम, owner और owner का avatar | हमेशा |
| परिचय | repo का description, ज़्यादा से ज़्यादा 26 शब्द या 180 कैरेक्टर | जब description हो |
| तस्वीर | README की कोई तस्वीर | जब कोई तस्वीर नीचे के नियमों पर खरी उतरे |
| फ़ीचर | README से ज़्यादा से ज़्यादा 4 आइटम | जब कम से कम 3 आइटम मिलें |
| Topics | repo के topics | जब फ़ीचर न हों और कम से कम 3 topics हों |
| कोड | README का कोई कोड सैंपल | जब कोई ब्लॉक नीचे के नियमों पर खरा उतरे |
| भाषाएँ | GitHub के भाषा के आँकड़े | जब एक से ज़्यादा भाषाएँ 1% से ऊपर हों |
| Stars | stars की संख्या | 10 या उससे ज़्यादा stars |
| लोग | ज़्यादा से ज़्यादा 24 contributors के चेहरे | जब कम से कम 5 चेहरे लोड हों |
| नया release | नए release का tag और तारीख | जब वीडियो अब भी 14 सेकंड से छोटा हो |
| (साल) से | repo बनने का साल | जब repo एक साल से पुराना हो और वीडियो अब भी 14 सेकंड से छोटा हो |
| Install | README से install का एक कमांड | जब कमांड मिले |
| अंत | repo का नाम और पता | हमेशा |

सबसे ज़्यादा इस्तेमाल हुई भाषा से मुख्य रंग भी तय होता है।

वीडियो ज़्यादा से ज़्यादा 22 सेकंड का रखा जाता है। सामग्री ज़्यादा होने पर सीन इस क्रम में हटाए जाते हैं, जब तक वीडियो इस सीमा में न आ जाए: लोग, भाषाएँ, topics, नया release, कोड। जिस repo में दिखाने को कम हो, उसका वीडियो 14 सेकंड से छोटा बनता है।

### तस्वीर

- README की पहली पाँच तस्वीरें देखी जाती हैं। Badges, SVG फ़ाइलें और sponsor वाली तस्वीरें छोड़ दी जाती हैं।
- पहली तस्वीर ली जाती है जो कम से कम 600x280 हो और जिसकी चौड़ाई भाग ऊँचाई 0.8 से 3.2 के बीच हो।
- वह repo की कोई फ़ाइल हो या GitHub के `githubusercontent.com` वाले किसी इमेज होस्ट पर हो। `github.com/user-attachments` वाले लिंक नहीं पढ़े जाते।

### फ़ीचर

इन जगहों को इसी क्रम में देखा जाता है। जहाँ पहले कम से कम 3 आइटम मिलें, वही लिया जाता है।

1. लिस्ट के आइटम जो bold से शुरू होते हैं।
2. ऐसी heading के नीचे के लिस्ट आइटम जिसमें "feature", "highlight" या "why " हो। उस सेक्शन के बाद एक और heading होनी चाहिए।
3. HTML लिस्ट के आइटम जो `<b>` या `<strong>` से शुरू होते हैं।
4. उस टेबल का पहला कॉलम जिसके header में "feature" हो।

हर आइटम 4 से 43 कैरेक्टर का होना चाहिए। सवाल, तीर वाले आइटम और लिंक के पते से शुरू होने वाले आइटम छोड़ दिए जाते हैं। कोड ब्लॉक के अंदर का टेक्स्ट अनदेखा किया जाता है।

### कोड

- भाषा के tag वाला fenced ब्लॉक। Shell, JSON, YAML, plain text, diff और ऐसे दूसरे ब्लॉक छोड़ दिए जाते हैं।
- 3 से 12 लाइनें, हर लाइन ज़्यादा से ज़्यादा 64 कैरेक्टर की।
- लंबे ब्लॉक को 12 या उससे कम लाइनों पर काटा जाता है, और हो सके तो ऐसी जगह जहाँ सारे ब्रैकेट बंद हों।

### Install

- ऐसी लाइन जो किसी जाने-पहचाने कमांड से शुरू हो, जैसे `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` या `docker run`। आगे `$` prompt हो तो भी चलता है।
- ज़्यादा से ज़्यादा 64 कैरेक्टर।
- जिस कमांड में repo या उसके owner का नाम हो, उसे प्राथमिकता मिलती है।

## दूसरे तरीकों से तुलना

| | repofilm | coding agent के लिए वीडियो skill | खुद Remotion से |
|---|---|---|---|
| Install | कुछ नहीं, बस एक नया ब्राउज़र | coding agent, skill और skill को जो चाहिए | Node.js और एक Remotion प्रोजेक्ट |
| अकाउंट या key | कोई नहीं | आम तौर पर agent के लिए एक | अपने कंप्यूटर पर render करने के लिए कोई नहीं। Remotion के लाइसेंस की शर्तें देख लें |
| पहले वीडियो तक का समय | लिंक पेस्ट करें, फिर export करें | सेटअप, prompting और rendering | सेटअप, सीन लिखना और rendering |
| कितना बदल सकते हैं | थोड़ा: आकार, और repo में क्या लिखा है | बहुत कुछ, agent से कहकर | सब कुछ, कोड में |
| क्या बना सकता है | एक ही तरह का वीडियो | लगभग कोई भी वीडियो | लगभग कोई भी वीडियो |

अगर आपको अपनी कहानी, डिज़ाइन या फ़ुटेज वाला वीडियो चाहिए, तो बाकी दो में से कोई तरीका अपनाएँ।

## यह क्या नहीं कर सकता

- तीन बदलाव तक लिखें। संपादन केवल ब्राउज़र में रहेंगे और लिंक में शामिल नहीं होंगे।
- इसमें voiceover नहीं है और यह आपके प्रोडक्ट को चलते हुए रिकॉर्ड नहीं करता।
- यह सिर्फ़ public repo पढ़ता है।
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- वीडियो में अपनी तरफ़ से जोड़े गए शब्द, जैसे "contributors" और "Latest release", अंग्रेज़ी में होते हैं।
- खड़े वीडियो में चौड़ी तस्वीर दाईं ओर से कट सकती है।
- MP4 · इसे ऐसा ब्राउज़र चाहिए जो WebCodecs से वीडियो encode कर सके। जहाँ H.264 उपलब्ध नहीं है वहाँ यह VP9 इस्तेमाल करता है, जिसे कुछ प्लेयर नहीं खोल पाते।
- फ़ाइल में आवाज़ AAC में होती है, या AAC न होने पर Opus में। अगर ब्राउज़र दोनों में से कोई encode न कर सके, तो फ़ाइल में आवाज़ नहीं होती।

प्रकाशन से पहले पाठ और चित्रों के उपयोग के अधिकार जांचें।

## प्राइवेसी

पेज GitHub के API से repo की जानकारी माँगता है और GitHub के इमेज होस्ट से तस्वीरें लोड करता है। हमारा कोई सर्वर नहीं है। वीडियो आपके कंप्यूटर पर बनता है। पेज कुछ भी सेव नहीं करता। repo का नाम address bar में जाता है, इसलिए वह आपके ब्राउज़र की history में रह सकता है। तीन बदलाव तक लिखें। संपादन केवल ब्राउज़र में रहेंगे और लिंक में शामिल नहीं होंगे।

## यह कैसे काम करता है

- `repo.js` GitHub के public API से repo पढ़ता है और वीडियो के लिए ज़रूरी चीज़ें चुनता है।
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` canvas पर वीडियो बनाता है। हर फ़्रेम सिर्फ़ समय पर निर्भर है, इसलिए प्रीव्यू और export में एक ही तस्वीर दिखती है।
- `sound.js` साउंडट्रैक बनाता है।
- `export.js` WebCodecs से हर सेकंड के 60 फ़्रेम encode करता है और mp4-muxer से MP4 लिखता है।
- `index.html` पेज है।

सादे ES modules, कोई build step नहीं।

## खुद चलाएँ

कोई भी static file server चलेगा:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

फिर http://localhost:8000 खोलें।

## टेस्ट

Node.js 22.12 या उसके बाद के वर्शन के साथ:

```sh
node --test
```

टेस्ट की कोई dependency नहीं है और वे नेटवर्क का इस्तेमाल नहीं करते।

## लाइसेंस

MIT।

दूसरों के बनाए हिस्से:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
