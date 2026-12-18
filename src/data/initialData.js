export const INITIAL_USERS = [
  {
    id: 'u-admin',
    name: 'Aarav Mehta',
    username: 'aarav-mehta',
    email: 'admin@vicharpulse.com',
    passwordHash: 'admin123',
    role: 'admin',
    bio: 'Founder & Chief Editor at VicharPulse. Passionate about clean web architecture, digital publishing, and Google AdSense compliance.',
    translations: {
      hi: { name: 'आरव मेहता', bio: 'विचारपल्स के संस्थापक और मुख्य संपादक। स्वच्छ वेब आर्किटेक्चर, डिजिटल प्रकाशन और Google AdSense अनुपालन के विशेषज्ञ।' },
      gu: { name: 'આરવ મહેતા', bio: 'વિચારપલ્સના સ્થાપક અને મુખ્ય સંપાદક. ક્લીન વેબ આર્કિટેક્ચર, ડિજિટલ પબ્લિશિંગ અને Google AdSense નિષ્ણાત.' },
    },
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80',
    socialLinks: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      website: 'https://vicharpulse.example.com',
    },
    status: 'active',
    emailVerified: true,
    createdAt: '2026-01-10T09:00:00Z',
  },
  {
    id: 'u-writer-1',
    name: 'Diya Patel',
    username: 'diya-patel',
    email: 'diya@vicharpulse.com',
    passwordHash: 'writer123',
    role: 'writer',
    bio: 'Tech writer & product thinker exploring AI workflows, frontend engineering, and mindful digital habits. Writes in English, Hindi, and Gujarati.',
    translations: {
      hi: { name: 'दीया पटेल', bio: 'टेक लेखिका और प्रोडक्ट थिंकर जो AI वर्कफ़्लो, फ्रंटएंड इंजीनियरिंग और डिजिटल आदतों पर लिखती हैं।' },
      gu: { name: 'દિયા પટેલ', bio: 'ટેક લેખિકા અને પ્રોડક્ટ થિંકર જે AI વર્કફ્લો, ફ્રન્ટએન્ડ એન્જિનિયરિંગ અને ડિજિટલ આદતો વિશે લખે છે.' },
    },
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80',
    socialLinks: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
    status: 'active',
    emailVerified: true,
    createdAt: '2026-02-04T11:30:00Z',
  },
  {
    id: 'u-writer-2',
    name: 'Rohan Sharma',
    username: 'rohan-sharma',
    email: 'rohan@vicharpulse.com',
    passwordHash: 'writer123',
    role: 'writer',
    bio: 'Independent business analyst & personal essayist covering creator economy, bootstrapped SaaS, and sustainable growth.',
    translations: {
      hi: { name: 'रोहन शर्मा', bio: 'स्वतंत्र बिज़नेस विश्लेषक और निबंधकार जो क्रिएटर इकॉनमी और SaaS ग्रोथ पर लिखते हैं।' },
      gu: { name: 'રોહન શર્મા', bio: 'સ્વતંત્ર બિઝનેસ વિશ્લેષક અને લેખક જે ક્રિએટર ઇકોનોમી અને SaaS ગ્રોથ પર લખે છે.' },
    },
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80',
    socialLinks: {
      linkedin: 'https://linkedin.com',
    },
    status: 'active',
    emailVerified: true,
    createdAt: '2026-02-18T14:15:00Z',
  },
];

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-tech',
    parentId: null,
    name: 'Technology',
    slug: 'technology',
    description: 'Deep dives into software, AI, and mobile ecosystems.',
    translations: {
      hi: { name: 'टेक्नोलॉजी', description: 'सॉफ्टवेयर, AI और मोबाइल तकनीक पर गहन लेख।' },
      gu: { name: 'ટેકનોલોજી', description: 'સોફ્ટવેર, AI અને મોબાઇલ ટેકનોલોજી પર ઊંડાણપૂર્વકના લેખો.' },
    },
  },
  {
    id: 'cat-ai',
    parentId: 'cat-tech',
    name: 'AI & Automation',
    slug: 'ai-automation',
    description: 'Practical artificial intelligence tools and workflows.',
    translations: {
      hi: { name: 'AI और ऑटोमेशन', description: 'व्यावहारिक आर्टिफिशियल इंटेलिजेंस टूल्स और वर्कफ़्लो।' },
      gu: { name: 'AI અને ઓટોમેશન', description: 'વ્યવહારુ આર્ટિફિશિયલ ઇન્ટેલિજન્સ ટૂલ્સ અને વર્કફ્લો.' },
    },
  },
  {
    id: 'cat-mobile',
    parentId: 'cat-tech',
    name: 'Mobile & Web',
    slug: 'mobile-web',
    description: 'Modern web performance, Core Web Vitals, and mobile UX.',
    translations: {
      hi: { name: 'मोबाइल और वेब', description: 'आधुनिक वेब परफॉर्मेंस, Core Web Vitals और मोबाइल UX।' },
      gu: { name: 'મોબાઇલ અને વેબ', description: 'આધુનિક વેબ પરફોર્મન્સ, Core Web Vitals અને મોબાઇલ UX.' },
    },
  },
  {
    id: 'cat-thoughts',
    parentId: null,
    name: 'Personal Thoughts',
    slug: 'personal-thoughts',
    description: 'Reflective essays, life lessons, and multilingual perspectives.',
    translations: {
      hi: { name: 'निजी विचार', description: 'चिंतनशील निबंध, जीवन के सबक और बहुभाषी दृष्टिकोण।' },
      gu: { name: 'અંગત વિચારો', description: 'ચિંતનાત્મક નિબંધો, જીવનના પાઠ અને બહુભાષી દ્રષ્ટિકોણ.' },
    },
  },
  {
    id: 'cat-lifestyle',
    parentId: null,
    name: 'Lifestyle',
    slug: 'lifestyle',
    description: 'Intentional living, productivity, and digital minimalism.',
    translations: {
      hi: { name: 'लाइफस्टाइल', description: 'सचेत जीवनशैली, उत्पादकता और डिजिटल मिनिमलिज़्म।' },
      gu: { name: 'લાઇફસ્ટાઇલ', description: 'સભાન જીવનશૈલી, ઉત્પાદકતા અને ડિજિટલ મિનિમલિઝમ.' },
    },
  },
  {
    id: 'cat-business',
    parentId: null,
    name: 'Business',
    slug: 'business',
    description: 'Creator economy, AdSense monetization, and digital strategy.',
    translations: {
      hi: { name: 'बिज़नेस', description: 'क्रिएटर इकॉनमी, AdSense कमाई और डिजिटल रणनीति।' },
      gu: { name: 'બિઝનેસ', description: 'ક્રિએટર ઇકોનોમી, AdSense કમાણી અને ડિજિટલ વ્યૂહરચના.' },
    },
  },
];

export const INITIAL_SERIES = [
  {
    id: 'ser-adsense',
    title: 'Google AdSense Mastery Series',
    slug: 'google-adsense-mastery',
    description: 'A step-by-step multi-part guide to building an AdSense-ready publication with clean SEO and zero CLS.',
    translations: {
      hi: { title: 'Google AdSense मास्टरी सीरीज़', description: 'स्वच्छ SEO और ज़ीरो CLS के साथ AdSense-तैयार प्रकाशन बनाने की मार्गदर्शिका।' },
      gu: { title: 'Google AdSense માસ્ટરી સિરીઝ', description: 'ક્લીન SEO અને ઝીરો CLS સાથે AdSense-રેડી પબ્લિકેશન બનાવવાની માર્ગદર્શિકા.' },
    },
    createdBy: 'u-admin',
  },
];

export const INITIAL_TAGS = [
  { id: 't-seo', name: 'Technical SEO', slug: 'technical-seo', translations: { hi: { name: 'टेक्निकल SEO' }, gu: { name: 'ટેકનિકલ SEO' } } },
  { id: 't-adsense', name: 'AdSense', slug: 'adsense', translations: { hi: { name: 'AdSense' }, gu: { name: 'AdSense' } } },
  { id: 't-ai', name: 'AI Workflows', slug: 'ai-workflows', translations: { hi: { name: 'AI वर्कफ़्लो' }, gu: { name: 'AI વર્કફ્લો' } } },
  { id: 't-gujarati', name: 'Gujarati Thoughts', slug: 'gujarati-thoughts', translations: { hi: { name: 'गुजराती विचार' }, gu: { name: 'ગુજરાતી વિચારો' } } },
  { id: 't-cwv', name: 'Core Web Vitals', slug: 'core-web-vitals', translations: { hi: { name: 'कोर वेब वाइटल्स' }, gu: { name: 'કોર વેબ વાઇટલ્સ' } } },
  { id: 't-writing', name: 'Writing Craft', slug: 'writing-craft', translations: { hi: { name: 'लेखन कला' }, gu: { name: 'લેખન કળા' } } },
];

export const INITIAL_POSTS = [
  {
    id: 'p-1',
    authorId: 'u-admin',
    categoryId: 'cat-business',
    seriesId: 'ser-adsense',
    seriesPart: 1,
    title: 'How to Structure Multi-Level Blog Content for Faster Google AdSense Approval',
    slug: 'structure-multi-level-blog-content-adsense-approval',
    excerpt:
      'Flat walls of text hurt both reader retention and search rankings. Learn how semantic headings, Table of Contents, and fixed-height ad slots prepare your site for AdSense.',
    content: `
      <p>Getting approved for Google AdSense requires more than publishing a handful of short articles. Reviewers evaluate site navigation, content originality, layout stability, and user experience.</p>
      <h2>Why Multi-Level Structure Matters for Readers and Crawlers</h2>
      <p>When an article uses clear hierarchical headings, readers can scan key takeaways within seconds while search engines understand topic depth.</p>
      <h3>The Role of Semantic HTML Tags</h3>
      <p>Every published post should wrap its body in an <code>&lt;article&gt;</code> element, keep exactly one <code>&lt;h1&gt;</code> for the main title, and organize sections with <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code>, and <code>&lt;h4&gt;</code>.</p>
      <blockquote>"Good structure respects the reader's time. When clarity comes first, engagement and monetization follow naturally."</blockquote>
      <h3>Preventing Cumulative Layout Shift (CLS)</h3>
      <p>Ad slots must reserve explicit vertical space using <code>min-height</code> so page text never jumps when advertisements load asynchronously.</p>
      <h4>Recommended Ad Slot Heights</h4>
      <ul>
        <li>Header Leaderboard: minimum 90px height</li>
        <li>In-Content Display Unit: minimum 250px height</li>
        <li>Footer Banner: minimum 90px height</li>
      </ul>
      <h2>Comparison: Flat Text vs. Structured Multi-Level Articles</h2>
      <table>
        <thead>
          <tr><th>Metric</th><th>Flat Text Post</th><th>Multi-Level Post</th></tr>
        </thead>
        <tbody>
          <tr><td>Table of Contents</td><td>None</td><td>Auto-generated from H2–H4</td></tr>
          <tr><td>Average Time on Page</td><td>45 seconds</td><td>3+ minutes</td></tr>
          <tr><td>AdSense Readiness</td><td>Low (Thin UX)</td><td>High (E-E-A-T Compliant)</td></tr>
        </tbody>
      </table>
      <div data-callout="true" class="callout-box"><strong>Editor Tip:</strong> Publish at least 15–25 original, in-depth posts (800+ words each) and complete your About, Contact, Privacy Policy, Terms, and Disclaimer pages before submitting your site.</div>
    `,
    translations: {
      hi: {
        title: 'तेज़ Google AdSense अप्रूवल के लिए मल्टी-लेवल ब्लॉग कंटेंट कैसे तैयार करें',
        excerpt: 'सादा लंबा टेक्स्ट पाठकों और SEO दोनों को नुकसान पहुँचाता है। जानें कि सेमेंटिक हेडिंग्स, विषय-सूची और फिक्स्ड-हाइट ऐड स्लॉट कैसे मदद करते हैं।',
        imageCaption: 'स्वच्छ संपादकीय टाइपोग्राफी और संरचित लेआउट Core Web Vitals को बेहतर बनाते हैं।',
        content: `
          <p>Google AdSense से अप्रूवल पाने के लिए केवल कुछ छोटे लेख प्रकाशित करना काफी नहीं है। समीक्षक साइट नेविगेशन, कंटेंट की मौलिकता, लेआउट स्थिरता और उपयोगकर्ता अनुभव की जाँच करते हैं।</p>
          <h2>मल्टी-लेवल संरचना क्यों महत्वपूर्ण है?</h2>
          <p>जब लेख में स्पष्ट हेडिंग्स होती हैं, तो पाठक मुख्य बिंदुओं को तुरंत समझ सकते हैं और सर्च इंजन विषय की गहराई को पहचानते हैं।</p>
          <h3>सेमेंटिक HTML टैग्स की भूमिका</h3>
          <p>प्रत्येक पोस्ट में मुख्य शीर्षक के लिए केवल एक <code>&lt;h1&gt;</code> और अनुभागों के लिए <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code>, <code>&lt;h4&gt;</code> होना चाहिए।</p>
          <blockquote>"अच्छी संरचना पाठक के समय का सम्मान करती है। जब स्पष्टता पहले आती है, तो जुड़ाव और कमाई स्वाभाविक रूप से बढ़ती है।"</blockquote>
          <h3>Cumulative Layout Shift (CLS) से बचाव</h3>
          <p>विज्ञापन स्लॉट के लिए <code>min-height</code> तय होना ज़रूरी है ताकि विज्ञापन लोड होते समय पेज का टेक्स्ट हिले नहीं।</p>
          <h4>अनुशंसित ऐड स्लॉट ऊँचाई</h4>
          <ul>
            <li>हेडर लीडरबोर्ड: न्यूनतम 90px ऊँचाई</li>
            <li>इन-कंटेंट डिस्प्ले यूनिट: न्यूनतम 250px ऊँचाई</li>
            <li>फुटर बैनर: न्यूनतम 90px ऊँचाई</li>
          </ul>
          <h2>तुलना: साधारण टेक्स्ट बनाम मल्टी-लेवल लेख</h2>
          <table>
            <thead>
              <tr><th>मापदंड</th><th>साधारण टेक्स्ट पोस्ट</th><th>मल्टी-लेवल पोस्ट</th></tr>
            </thead>
            <tbody>
              <tr><td>विषय-सूची (TOC)</td><td>कोई नहीं</td><td>H2–H4 से स्वतः निर्मित</td></tr>
              <tr><td>औसत पठन समय</td><td>45 सेकंड</td><td>3+ मिनट</td></tr>
              <tr><td>AdSense तैयारी</td><td>कम (कमज़ोर UX)</td><td>उच्च (E-E-A-T अनुकूल)</td></tr>
            </tbody>
          </table>
          <div data-callout="true" class="callout-box"><strong>संपादक सुझाव:</strong> आवेदन से पहले कम से कम 15–25 मौलिक लेख (800+ शब्द) और About, Contact, Privacy Policy, Terms व Disclaimer पेज अवश्य पूरे करें।</div>
        `,
      },
      gu: {
        title: 'ઝડપી Google AdSense મંજૂરી માટે મલ્ટી-લેવલ બ્લોગ કન્ટેન્ટ કેવી રીતે બનાવવું',
        excerpt: 'સાદો લાંબો ટેક્સ્ટ વાચકો અને SEO બંનેને નુકસાન કરે છે. જાણો કેવી રીતે સેમેન્ટિક હેડિંગ્સ, Table of Contents અને ફિક્સ્ડ-હાઇટ એડ સ્લોટ્સ મદદ કરે છે.',
        imageCaption: 'સ્વચ્છ એડિટોરિયલ ટાઇપોગ્રાફી અને સ્ટ્રક્ચર્ડ લેઆઉટ Core Web Vitals સુધારે છે.',
        content: `
          <p>Google AdSense ની મંજૂરી મેળવવા માટે માત્ર થોડા ટૂંકા લેખો પ્રકાશિત કરવા પૂરતા નથી. રિવ્યુઅર્સ સાઇટ નેવિગેશન, કન્ટેન્ટની મૌલિકતા, લેઆઉટ સ્થિરતા અને યુઝર અનુભવ તપાસે છે.</p>
          <h2>મલ્ટી-લેવલ સ્ટ્રક્ચર કેમ મહત્વનું છે?</h2>
          <p>જ્યારે લેખમાં સ્પષ્ટ હેડિંગ્સ હોય છે, ત્યારે વાચકો મુખ્ય મુદ્દાઓ ઝડપથી વાંચી શકે છે અને સર્ચ એન્જિન વિષયની ઊંડાઈ સમજે છે.</p>
          <h3>સેમેન્ટિક HTML ટેગ્સની ભૂમિકા</h3>
          <p>દરેક પોસ્ટમાં મુખ્ય ટાઇટલ માટે ફક્ત એક જ <code>&lt;h1&gt;</code> અને વિભાગો માટે <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code>, <code>&lt;h4&gt;</code> હોવા જોઈએ.</p>
          <blockquote>"સારું સ્ટ્રક્ચર વાચકના સમયનું સન્માન કરે છે. જ્યારે સ્પષ્ટતા પ્રથમ આવે છે, ત્યારે એન્ગેજમેન્ટ અને કમાણી આપમેળે વધે છે."</blockquote>
          <h3>Cumulative Layout Shift (CLS) થી બચાવ</h3>
          <p>જાહેરાત લોડ થાય ત્યારે પેજનું લખાણ હલે નહીં તે માટે એડ સ્લોટ્સમાં <code>min-height</code> નક્કી હોવી જરૂરી છે.</p>
          <h4>ભલામણ કરેલ એડ સ્લોટ ઊંચાઈ</h4>
          <ul>
            <li>હેડર લીડરબોર્ડ: ઓછામાં ઓછી 90px ઊંચાઈ</li>
            <li>ઇન-કન્ટેન્ટ ડિસ્પ્લે યુનિટ: ઓછામાં ઓછી 250px ઊંચાઈ</li>
            <li>ફૂટર બેનર: ઓછામાં ઓછી 90px ઊંચાઈ</li>
          </ul>
          <h2>સરખામણી: સાદો ટેક્સ્ટ વિરુદ્ધ મલ્ટી-લેવલ લેખ</h2>
          <table>
            <thead>
              <tr><th>માપદંડ</th><th>સાદો ટેક્સ્ટ પોસ્ટ</th><th>મલ્ટી-લેવલ પોસ્ટ</th></tr>
            </thead>
            <tbody>
              <tr><td>Table of Contents</td><td>નથી</td><td>H2–H4 માંથી આપમેળે બને છે</td></tr>
              <tr><td>સરેરાશ વાંચન સમય</td><td>45 સેકન્ડ</td><td>3+ મિનિટ</td></tr>
              <tr><td>AdSense તૈયારી</td><td>ઓછી</td><td>ઉચ્ચ (E-E-A-T સુસંગત)</td></tr>
            </tbody>
          </table>
          <div data-callout="true" class="callout-box"><strong>એડિટર ટિપ:</strong> અરજી કરતા પહેલા ઓછામાં ઓછા 15–25 મૌલિક લેખો (800+ શબ્દો) અને About, Contact, Privacy Policy, Terms તથા Disclaimer પેજ પૂર્ણ રાખો.</div>
        `,
      },
    },
    featuredImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Minimalist desk with laptop showing structured editorial blog layout',
    imageCaption: 'Clean editorial typography and structured layouts improve Core Web Vitals.',
    metaTitle: 'Multi-Level Blog Content for Google AdSense Approval | VicharPulse',
    metaDescription: 'Learn how semantic HTML, Table of Contents, and CLS-safe ad slots help your multi-writer blog get Google AdSense approval.',
    status: 'published',
    adminNote: '',
    isFeatured: true,
    originalityConfirmed: true,
    tagIds: ['t-seo', 't-adsense', 't-cwv'],
    bookmarks: 42,
    comments: [
      { id: 'c-1', author: 'Karan Joshi', text: 'The comparison table and CLS height numbers are super helpful!', createdAt: '2026-12-10T10:15:00Z' },
    ],
    publishedAt: '2026-12-08T08:00:00Z',
    updatedAt: '2026-12-08T08:00:00Z',
  },
  {
    id: 'p-2',
    authorId: 'u-admin',
    categoryId: 'cat-mobile',
    seriesId: 'ser-adsense',
    seriesPart: 2,
    title: 'Technical SEO Checklist: JSON-LD, Dynamic Sitemaps, and WebP Images',
    slug: 'technical-seo-checklist-jsonld-sitemap-webp',
    excerpt:
      'Part 2 of the AdSense Mastery Series covers structured schema markup, canonical URLs, lazy-loaded WebP media, and clean external link hygiene.',
    content: `
      <p>Once your editorial workflow is in place, technical SEO ensures every published article is discoverable and properly indexed by Google Search Console.</p>
      <h2>Essential Schema Markup for Blogs</h2>
      <p>Every blog detail page should output three structured JSON-LD schemas: <strong>Article</strong>, <strong>BreadcrumbList</strong>, and <strong>Person</strong> for the author profile.</p>
      <h3>Image Optimization &amp; Alt Attributes</h3>
      <p>Serving images in WebP format with explicit <code>width</code>, <code>height</code>, and descriptive <code>alt</code> text keeps Largest Contentful Paint (LCP) fast on mobile connections.</p>
      <h2>Link Hygiene &amp; Security</h2>
      <p>External references should always include <code>rel="noopener noreferrer"</code> and open in a new tab so readers don't lose their place in your article.</p>
    `,
    translations: {
      hi: {
        title: 'टेक्निकल SEO चेकलिस्ट: JSON-LD, डायनेमिक साइटमैप और WebP इमेज',
        excerpt: 'AdSense मास्टरी सीरीज़ के भाग 2 में स्ट्रक्चर्ड स्कीमा मार्कअप, कैनोनिकल URL, लेज़ी-लोडेड WebP मीडिया और सुरक्षित लिंक नियम शामिल हैं।',
        content: `
          <p>संपादकीय प्रक्रिया तैयार होने के बाद, टेक्निकल SEO यह सुनिश्चित करता है कि हर लेख Google Search Console में सही ढंग से इंडेक्स हो।</p>
          <h2>ब्लॉग के लिए आवश्यक स्कीमा मार्कअप</h2>
          <p>प्रत्येक ब्लॉग पेज पर <strong>Article</strong>, <strong>BreadcrumbList</strong> और <strong>Person</strong> JSON-LD स्कीमा होना चाहिए।</p>
          <h3>इमेज ऑप्टिमाइज़ेशन</h3>
          <p>WebP फॉर्मेट और स्पष्ट <code>alt</code> टेक्स्ट से मोबाइल पर पेज तेज़ी से लोड होता है।</p>
        `,
      },
      gu: {
        title: 'ટેકનિકલ SEO ચેકલિસ્ટ: JSON-LD, ડાયનેમિક સાઇટમેપ અને WebP ઇમેજીસ',
        excerpt: 'AdSense માસ્ટરી સિરીઝના ભાગ 2 માં સ્ટ્રક્ચર્ડ સ્કીમા માર્કઅપ, કેનોનિકલ URL, લેઝી-લોડેડ WebP મીડિયા અને સુરક્ષિત લિંક નિયમો સમજાવ્યા છે.',
        content: `
          <p>એડિટોરિયલ વર્કફ્લો તૈયાર થઈ ગયા પછી, ટેકનિકલ SEO સુનિશ્ચિત કરે છે કે દરેક પ્રકાશિત લેખ Google Search Console માં યોગ્ય રીતે ઇન્ડેક્સ થાય.</p>
          <h2>બ્લોગ માટે જરૂરી સ્કીમા માર્કઅપ</h2>
          <p>દરેક બ્લોગ પેજ પર <strong>Article</strong>, <strong>BreadcrumbList</strong> અને <strong>Person</strong> JSON-LD સ્કીમા હોવું જોઈએ.</p>
          <h3>ઇમેજ ઓપ્ટિમાઇઝેશન અને Alt ટેક્સ્ટ</h3>
          <p>WebP ફોર્મેટ અને યોગ્ય <code>alt</code> ટેક્સ્ટ મોબાઇલ પર પેજની ઝડપ વધારે છે.</p>
        `,
      },
    },
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Analytics dashboard showing search engine performance and Core Web Vitals',
    imageCaption: 'Monitoring Search Console indexing and Core Web Vitals.',
    metaTitle: 'Technical SEO Checklist: JSON-LD, Sitemaps & WebP',
    metaDescription: 'Implement Article JSON-LD, dynamic sitemaps, and WebP lazy loading for faster indexing.',
    status: 'published',
    adminNote: '',
    isFeatured: true,
    originalityConfirmed: true,
    tagIds: ['t-seo', 't-cwv'],
    bookmarks: 29,
    comments: [],
    publishedAt: '2026-12-11T09:30:00Z',
    updatedAt: '2026-12-11T09:30:00Z',
  },
  {
    id: 'p-3',
    authorId: 'u-writer-1',
    categoryId: 'cat-thoughts',
    seriesId: null,
    seriesPart: null,
    title: 'Clarity of Thought: Why Writing Personal Reflections in Your Mother Tongue Matters',
    slug: 'writing-personal-thoughts-mother-tongue-gujarati',
    excerpt:
      'Exploring how writing in English, Hindi, and Gujarati deepens authenticity, preserves cultural nuance, and connects with readers.',
    content: `
      <p>Language shapes how we process emotions. When we write personal reflections in our native language, every nuance feels genuine and direct.</p>
      <h2>The Joy of Expressing in Your Native Voice</h2>
      <p>Native Unicode typography allows readers across English, Gujarati, and Hindi to experience personal essays exactly as the author intended.</p>
      <blockquote>"When thoughts are honest and original, language becomes a bridge rather than a barrier."</blockquote>
    `,
    translations: {
      hi: {
        title: 'विचारों की स्पष्टता: मातृभाषा में अपने निजी विचार लिखना क्यों ज़रूरी है',
        excerpt: 'जानिए कैसे हिंदी, गुजराती और अंग्रेज़ी में लिखना प्रामाणिकता को गहरा करता है और पाठकों से सीधा जुड़ाव बनाता है।',
        content: `
          <p>भाषा यह तय करती है कि हम अपनी भावनाओं को कैसे समझते हैं। मातृभाषा में लिखे गए विचार सीधे दिल तक पहुँचते हैं।</p>
          <h2>मातृभाषा में लिखने का आनंद</h2>
          <p>यूनिकोड टाइपोग्राफी की मदद से हिंदी, गुजराती और अंग्रेज़ी में लेख पढ़ना बेहद सहज और स्पष्ट हो जाता है।</p>
          <blockquote>"जब विचार सच्चे और मौलिक होते हैं, तो भाषा बाधा नहीं बल्कि सेतु बन जाती है।"</blockquote>
        `,
      },
      gu: {
        title: 'વિચારોની સ્પષ્ટતા: માતૃભાષામાં અંગત વિચારો લખવાનું મહત્વ',
        excerpt: 'જાણો કેવી રીતે ગુજરાતી, હિન્દી અને અંગ્રેજીમાં લખવાથી વિચારોમાં મૌલિકતા આવે છે અને વાચકો સાથે ઊંડો સંવાદ થાય છે.',
        content: `
          <p>ભાષા આપણી લાગણીઓને વ્યક્ત કરવાનું માધ્યમ છે. જ્યારે આપણે માતૃભાષામાં અંગત વિચારો લખીએ છીએ, ત્યારે દરેક શબ્દ સીધો હૃદય સુધી પહોંચે છે.</p>
          <h2>માતૃભાષામાં લખવાનો આનંદ</h2>
          <p>સંપૂર્ણ યુનિકોડ ફોન્ટ સપોર્ટ સાથે ગુજરાતી, હિન્દી અને અંગ્રેજીમાં વાંચનનો અનુભવ એકદમ સ્પષ્ટ અને સુંદર બને છે.</p>
          <blockquote>"જ્યારે વિચારો સાચા અને મૌલિક હોય, ત્યારે ભાષા કોઈ અવરોધ નથી રહેતી — તે સેતુ બની જાય છે."</blockquote>
        `,
      },
    },
    featuredImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Open notebook and fountain pen on wooden table for personal thought writing',
    imageCaption: 'Authentic personal essays thrive on original voice and clean typography.',
    metaTitle: 'Writing Personal Thoughts in Gujarati, Hindi & English | VicharPulse',
    metaDescription: 'Why multilingual personal essays create deeper reader connection.',
    status: 'published',
    adminNote: '',
    isFeatured: true,
    originalityConfirmed: true,
    tagIds: ['t-gujarati', 't-writing'],
    bookmarks: 58,
    comments: [
      { id: 'c-2', author: 'Meera Desai', text: 'ખૂબ જ સુંદર લેખ! Gujarati font rendering looks super clean.', createdAt: '2026-12-13T16:40:00Z' },
    ],
    publishedAt: '2026-12-12T12:00:00Z',
    updatedAt: '2026-12-12T12:00:00Z',
  },
  {
    id: 'p-4',
    authorId: 'u-writer-1',
    categoryId: 'cat-ai',
    seriesId: null,
    seriesPart: null,
    title: 'Human-First AI Workflows: Using Tools Without Losing Your Editorial Voice',
    slug: 'human-first-ai-workflows-editorial-voice',
    excerpt:
      'How independent writers use AI for outlining and research verification while keeping every sentence 100% original and human-crafted.',
    content: `
      <p>Search engines and readers alike can spot generic, automated prose within two paragraphs. The winning formula is human judgment supported by focused tooling.</p>
      <h2>Where AI Helps vs. Where Writers Must Lead</h2>
      <p>Use automation to organize research notes and check heading hierarchy, never to replace lived experience or personal perspective.</p>
    `,
    translations: {
      hi: {
        title: 'ह्यूमन-फर्स्ट AI वर्कफ़्लो: अपनी लेखन शैली खोए बिना टूल्स का उपयोग',
        excerpt: 'स्वतंत्र लेखक रिसर्च और आउटलाइन के लिए AI का उपयोग कैसे करते हैं जबकि हर वाक्य 100% मौलिक और मानवीय रहता है।',
        content: `
          <p>पाठक और सर्च इंजन दोनों ही सामान्य ऑटोमेटेड लेख को तुरंत पहचान लेते हैं। असली सफलता मानवीय सोच और सही टूल्स के संतुलन में है।</p>
          <h2>AI कहाँ मदद करता है और लेखक को कहाँ नेतृत्व करना चाहिए</h2>
          <p>रिसर्च नोट्स व्यवस्थित करने के लिए टूल्स का उपयोग करें, लेकिन अपने अनुभव और दृष्टिकोण को हमेशा स्वयं लिखें।</p>
        `,
      },
      gu: {
        title: 'હ્યુમન-ફર્સ્ટ AI વર્કફ્લો: તમારી મૌલિક શૈલી જાળવીને ટૂલ્સનો ઉપયોગ',
        excerpt: 'સ્વતંત્ર લેખકો રિસર્ચ અને આઉટલાઇન માટે AI નો ઉપયોગ કેવી રીતે કરે છે જ્યારે દરેક વાક્ય 100% મૌલિક અને માનવીય રહે છે.',
        content: `
          <p>વાચકો અને સર્ચ એન્જિન બંને મશીનથી લખાયેલા સામાન્ય લખાણને તરત ઓળખી લે છે. સાચી સફળતા માનવીય વિચાર અને સ્માર્ટ ટૂલ્સના સંતુલનમાં છે.</p>
          <h2>AI ક્યાં મદદ કરે છે અને લેખકે ક્યાં આગેવાની લેવી જોઈએ</h2>
          <p>રિસર્ચ નોટ્સ ગોઠવવા માટે ટૂલ્સ વાપરો, પરંતુ તમારા અનુભવ અને દ્રષ્ટિકોણ હંમેશા જાતે જ લખો.</p>
        `,
      },
    },
    featuredImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Close-up of circuit board representing modern AI and human collaboration',
    imageCaption: 'Technology works best when it amplifies human creativity.',
    metaTitle: 'Human-First AI Workflows for Writers',
    metaDescription: 'Keep your writing original and E-E-A-T compliant while using modern research workflows.',
    status: 'published',
    adminNote: '',
    isFeatured: false,
    originalityConfirmed: true,
    tagIds: ['t-ai', 't-writing'],
    bookmarks: 19,
    comments: [],
    publishedAt: '2026-12-14T10:00:00Z',
    updatedAt: '2026-12-14T10:00:00Z',
  },
  {
    id: 'p-5',
    authorId: 'u-writer-2',
    categoryId: 'cat-lifestyle',
    seriesId: null,
    seriesPart: null,
    title: 'Digital Minimalism for Creators: Designing a Distraction-Free Morning Routine',
    slug: 'digital-minimalism-creators-morning-routine',
    excerpt:
      'Practical habits to reclaim deep focus before checking notifications, helping writers produce thoughtful long-form articles consistently.',
    content: `
      <p>Most writers struggle not from a lack of ideas, but from fragmented attention. Protecting the first 60 minutes of your morning transforms output quality.</p>
      <h2>The Three-Rule Morning Protocol</h2>
      <ul>
        <li>Keep your phone outside the workspace until 9:00 AM.</li>
        <li>Write 400 words before opening email or social feeds.</li>
        <li>Review yesterday's outline with a cup of tea or coffee.</li>
      </ul>
    `,
    translations: {
      hi: {
        title: 'क्रिएटर्स के लिए डिजिटल मिनिमलिज़्म: ध्यान भटकाए बिना सुबह की दिनचर्या',
        excerpt: 'नोटिफिकेशन देखने से पहले गहरी एकाग्रता वापस पाने की व्यावहारिक आदतें, जिससे लेखक नियमित रूप से बेहतरीन लेख लिख सकें।',
        content: `
          <p>अधिकांश लेखकों की समस्या विचारों की कमी नहीं बल्कि बंटा हुआ ध्यान है। सुबह के पहले 60 मिनट सुरक्षित रखने से लेखन की गुणवत्ता बदल जाती है।</p>
          <h2>सुबह के तीन नियम</h2>
          <ul>
            <li>सुबह 9:00 बजे तक फ़ोन को कार्यस्थल से दूर रखें।</li>
            <li>ईमेल या सोशल मीडिया खोलने से पहले 400 शब्द लिखें।</li>
            <li>चाय या कॉफ़ी के साथ कल की रूपरेखा की समीक्षा करें।</li>
          </ul>
        `,
      },
      gu: {
        title: 'ક્રિએટર્સ માટે ડિજિટલ મિનિમલિઝમ: વિક્ષેપ વિનાની સવારની દિનચર્યા',
        excerpt: 'નોટિફિકેશન જોયા પહેલા ઊંડી એકાગ્રતા મેળવવાની વ્યવહારુ આદતો, જે લેખકોને નિયમિતપણે ઉત્તમ લેખો લખવામાં મદદ કરે છે.',
        content: `
          <p>મોટાભાગના લેખકોને વિચારોની કમી નથી હોતી, પરંતુ વિખેરાયેલું ધ્યાન નડે છે. સવારની પ્રથમ 60 મિનિટ સુરક્ષિત રાખવાથી લખાણની ગુણવત્તા બદલાઈ જાય છે.</p>
          <h2>સવારના ત્રણ નિયમો</h2>
          <ul>
            <li>સવારે 9:00 વાગ્યા સુધી ફોનને વર્કસ્પેસથી દૂર રાખો.</li>
            <li>ઈમેઈલ કે સોશિયલ મીડિયા ખોલતા પહેલા 400 શબ્દો લખો.</li>
            <li>ચા કે કોફી સાથે ગઈકાલની આઉટલાઇન તપાસો.</li>
          </ul>
        `,
      },
    },
    featuredImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Calm morning workspace with notebook and coffee cup',
    imageCaption: 'Protecting deep work hours leads to higher-quality writing.',
    metaTitle: 'Digital Minimalism for Creators',
    metaDescription: 'Build a distraction-free morning routine for consistent long-form writing.',
    status: 'pending',
    adminNote: '',
    isFeatured: false,
    originalityConfirmed: true,
    tagIds: ['t-writing'],
    bookmarks: 0,
    comments: [],
    publishedAt: null,
    updatedAt: '2026-12-16T09:20:00Z',
  },
  {
    id: 'p-6',
    authorId: 'u-writer-1',
    categoryId: 'cat-tech',
    seriesId: null,
    seriesPart: null,
    title: 'Drafting Clean React Components for Content-Heavy Publications',
    slug: 'drafting-clean-react-components-publications',
    excerpt:
      'Notes on lazy-loading media, semantic article wrappers, and keeping bundle sizes lean for readers on mobile networks.',
    content: `
      <p>Content-heavy sites must prioritize fast First Contentful Paint and zero layout jitter.</p>
      <h2>Component Checklist</h2>
      <p>Keep route-level views modular and ensure every image carries explicit width and height attributes.</p>
    `,
    translations: {
      hi: {
        title: 'कंटेंट-हैवी प्रकाशनों के लिए क्लीन React कंपोनेंट्स बनाना',
        excerpt: 'लेज़ी-लोडिंग मीडिया, सेमेंटिक आर्टिकल रैपर और मोबाइल नेटवर्क पर तेज़ लोडिंग के लिए बंडल साइज छोटा रखने के सुझाव।',
        content: `
          <p>कंटेंट-प्रधान वेबसाइटों को तेज़ लोडिंग और ज़ीरो लेआउट शिफ्ट को प्राथमिकता देनी चाहिए।</p>
          <h2>कंपोनेंट चेकलिस्ट</h2>
          <p>रूट-लेवल व्यू को मॉड्यूलर रखें और सुनिश्चित करें कि हर इमेज में width और height एट्रिब्यूट हों।</p>
        `,
      },
      gu: {
        title: 'કન્ટેન્ટ-હેવી પબ્લિકેશન્સ માટે ક્લીન React કમ્પોનન્ટ્સ બનાવવા',
        excerpt: 'લેઝી-લોડિંગ મીડિયા, સેમેન્ટિક આર્ટિકલ રેપર અને મોબાઇલ નેટવર્ક પર ઝડપી લોડિંગ માટે બંડલ સાઇઝ ઓછી રાખવાની રીતો.',
        content: `
          <p>કન્ટેન્ટ-આધારિત વેબસાઇટ્સે ઝડપી લોડિંગ અને ઝીરો લેઆઉટ શિફ્ટને પ્રાથમિકતા આપવી જોઈએ.</p>
          <h2>કમ્પોનન્ટ ચેકલિસ્ટ</h2>
          <p>દરેક રૂટને મોડ્યુલર રાખો અને દરેક ઇમેજમાં સ્પષ્ટ width અને height આપો.</p>
        `,
      },
    },
    featuredImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Clean React code on a developer monitor',
    imageCaption: 'Modular React architecture.',
    metaTitle: 'Clean React Components for Publications',
    metaDescription: 'Performance patterns for content-heavy React applications.',
    status: 'rejected',
    adminNote: 'Please expand the article to at least 600 words with an H3 sub-section and a concrete code comparison table before resubmitting.',
    isFeatured: false,
    originalityConfirmed: true,
    tagIds: ['t-cwv'],
    bookmarks: 0,
    comments: [],
    publishedAt: null,
    updatedAt: '2026-12-15T17:10:00Z',
  },
];

export const INITIAL_PAGES = [
  {
    id: 'pg-about',
    title: 'About Us',
    slug: 'about',
    content: `
      <p><strong>VicharPulse</strong> is an open, multi-writer blogging platform and digital publication built to empower thoughtful voices across Technology, Business, Lifestyle, and Personal Thoughts.</p>
      <h2>Our Editorial Mission</h2>
      <p>We believe high-quality, original writing deserves a clean, fast, and distraction-free reading environment. Every submission is reviewed by our editorial team for originality, factual clarity, and semantic SEO structure before going live.</p>
      <h2>Ownership &amp; Editorial Team</h2>
      <ul>
        <li><strong>Founder &amp; Chief Editor:</strong> Aarav Mehta (Ahmedabad, India)</li>
        <li><strong>Contributing Editors:</strong> Diya Patel &amp; Rohan Sharma</li>
        <li><strong>Editorial Contact:</strong> editorial@vicharpulse.example.com</li>
      </ul>
    `,
    translations: {
      hi: {
        title: 'हमारे बारे में',
        content: `
          <p><strong>विचारपल्स (VicharPulse)</strong> एक ओपन, मल्टी-राइटर ब्लॉगिंग प्लेटफॉर्म और डिजिटल प्रकाशन है जो टेक्नोलॉजी, बिज़नेस, लाइफस्टाइल और निजी विचारों को मंच प्रदान करता है।</p>
          <h2>हमारा संपादकीय मिशन</h2>
          <p>प्रत्येक लेख को प्रकाशित होने से पहले हमारी संपादकीय टीम द्वारा मौलिकता, स्पष्टता और SEO संरचना के लिए जाँचा जाता है।</p>
          <h2>स्वामित्व और संपादकीय टीम</h2>
          <ul>
            <li><strong>संस्थापक और मुख्य संपादक:</strong> आरव मेहता (अहमदाबाद, भारत)</li>
            <li><strong>योगदानकर्ता संपादक:</strong> दीया पटेल और रोहन शर्मा</li>
            <li><strong>ईमेल:</strong> editorial@vicharpulse.example.com</li>
          </ul>
        `,
      },
      gu: {
        title: 'અમારા વિશે',
        content: `
          <p><strong>વિચારપલ્સ (VicharPulse)</strong> એક ઓપન, મલ્ટી-રાઇટર બ્લોગિંગ પ્લેટફોર્મ અને ડિજિટલ પબ્લિકેશન છે જે ટેકનોલોજી, બિઝનેસ, લાઇફસ્ટાઇલ અને અંગત વિચારોને મંચ આપે છે.</p>
          <h2>અમારું એડિટોરિયલ મિશન</h2>
          <p>દરેક લેખ પ્રકાશિત થતા પહેલા અમારી એડિટોરિયલ ટીમ દ્વારા મૌલિકતા, સ્પષ્ટતા અને SEO સ્ટ્રક્ચર માટે ચકાસવામાં આવે છે.</p>
          <h2>માલિકી અને એડિટોરિયલ ટીમ</h2>
          <ul>
            <li><strong>સ્થાપક અને મુખ્ય સંપાદક:</strong> આરવ મહેતા (અમદાવાદ, ભારત)</li>
            <li><strong>સહયોગી સંપાદકો:</strong> દિયા પટેલ અને રોહન શર્મા</li>
            <li><strong>સંપર્ક ઈમેઈલ:</strong> editorial@vicharpulse.example.com</li>
          </ul>
        `,
      },
    },
    updatedAt: '2026-12-01T10:00:00Z',
  },
  {
    id: 'pg-privacy',
    title: 'Privacy Policy',
    slug: 'privacy-policy',
    content: `
      <p>At <strong>VicharPulse</strong>, we respect your privacy and are committed to protecting your personal data.</p>
      <h2>Cookies &amp; Google AdSense</h2>
      <p>Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website. Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
      <h2>User Data Usage</h2>
      <p>We collect only the information voluntarily provided during writer registration or contact form submissions. We never sell personal data to third parties.</p>
    `,
    translations: {
      hi: {
        title: 'गोपनीयता नीति',
        content: `
          <p><strong>विचारपल्स (VicharPulse)</strong> में हम आपकी गोपनीयता का सम्मान करते हैं और आपके व्यक्तिगत डेटा की सुरक्षा के लिए प्रतिबद्ध हैं।</p>
          <h2>कुकीज़ और Google AdSense</h2>
          <p>Google सहित तृतीय-पक्ष विक्रेता इस वेबसाइट पर आपकी पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग करते हैं।</p>
          <h2>डेटा उपयोग</h2>
          <p>हम केवल वही जानकारी एकत्र करते हैं जो आप लेखक पंजीकरण या संपर्क फ़ॉर्म के माध्यम से स्वेच्छा से देते हैं।</p>
        `,
      },
      gu: {
        title: 'પ્રાઇવસી પોલિસી',
        content: `
          <p><strong>વિચારપલ્સ (VicharPulse)</strong> પર અમે તમારી ગોપનીયતાનું સન્માન કરીએ છીએ અને તમારા વ્યક્તિગત ડેટાની સુરક્ષા માટે પ્રતિબદ્ધ છીએ.</p>
          <h2>કૂકીઝ અને Google AdSense</h2>
          <p>Google સહિત થર્ડ-પાર્ટી વેન્ડર્સ આ વેબસાઇટની તમારી મુલાકાતના આધારે જાહેરાતો બતાવવા માટે કૂકીઝનો ઉપયોગ કરે છે.</p>
          <h2>ડેટાનો ઉપયોગ</h2>
          <p>અમે ફક્ત લેખક રજીસ્ટ્રેશન અથવા કોન્ટેક્ટ ફોર્મ દ્વારા તમે આપેલી માહિતી જ એકત્રિત કરીએ છીએ.</p>
        `,
      },
    },
    updatedAt: '2026-12-01T10:00:00Z',
  },
  {
    id: 'pg-terms',
    title: 'Terms & Conditions',
    slug: 'terms',
    content: `
      <p>By accessing or contributing to <strong>VicharPulse</strong>, you agree to comply with these Terms &amp; Conditions.</p>
      <h2>Original Content &amp; Copyright Policy</h2>
      <p>All writers must confirm that every submitted article is 100% original work and does not infringe upon any third-party copyright.</p>
      <h2>Editorial Moderation</h2>
      <p>Our Admin team reserves the right to edit formatting for semantic SEO compliance or decline submissions that violate guidelines.</p>
    `,
    translations: {
      hi: {
        title: 'नियम और शर्तें',
        content: `
          <p><strong>विचारपल्स</strong> का उपयोग करके आप इन नियमों और शर्तों से सहमत होते हैं।</p>
          <h2>मौलिक सामग्री और कॉपीराइट नीति</h2>
          <p>सभी लेखकों को यह सुनिश्चित करना होगा कि प्रत्येक लेख 100% मौलिक है और किसी कॉपीराइट का उल्लंघन नहीं करता है।</p>
        `,
      },
      gu: {
        title: 'નિયમો અને શરતો',
        content: `
          <p><strong>વિચારપલ્સ</strong> નો ઉપયોગ કરીને તમે આ નિયમો અને શરતો સાથે સંમત થાઓ છો.</p>
          <h2>મૌલિક કન્ટેન્ટ અને કોપીરાઇટ નીતિ</h2>
          <p>દરેક લેખકે ખાતરી આપવી પડશે કે તેમનો લેખ 100% મૌલિક છે અને કોઈના કોપીરાઇટનું ઉલ્લંઘન કરતો નથી.</p>
        `,
      },
    },
    updatedAt: '2026-12-01T10:00:00Z',
  },
  {
    id: 'pg-disclaimer',
    title: 'Disclaimer',
    slug: 'disclaimer',
    content: `
      <p>The views, personal thoughts, and opinions expressed in articles published on <strong>VicharPulse</strong> belong solely to the respective authors.</p>
      <h2>No Professional Advice</h2>
      <p>All content is provided for informational and educational purposes only.</p>
    `,
    translations: {
      hi: {
        title: 'अस्वीकरण',
        content: `
          <p><strong>विचारपल्स</strong> पर प्रकाशित लेखों में व्यक्त विचार और राय पूरी तरह से संबंधित लेखकों के हैं।</p>
          <h2>व्यावसायिक सलाह नहीं</h2>
          <p>सभी सामग्री केवल सूचनात्मक और शैक्षिक उद्देश्यों के लिए प्रदान की गई है।</p>
        `,
      },
      gu: {
        title: 'ડિસ્ક્લેમર',
        content: `
          <p><strong>વિચારપલ્સ</strong> પર પ્રકાશિત લેખોમાં વ્યક્ત થયેલા વિચારો અને મંતવ્યો સંપૂર્ણપણે જે-તે લેખકના પોતાના છે.</p>
          <h2>વ્યાવસાયિક સલાહ નથી</h2>
          <p>બધું જ કન્ટેન્ટ ફક્ત માહિતી અને શૈક્ષણિક હેતુ માટે આપવામાં આવે છે.</p>
        `,
      },
    },
    updatedAt: '2026-12-01T10:00:00Z',
  },
];

export const INITIAL_SITE_SETTINGS = {
  id: 'settings-1',
  siteName: 'VicharPulse',
  tagline: 'Multi-Writer Blogging & Personal Thoughts Platform',
  logoUrl: '',
  officialEmail: 'editorial@vicharpulse.example.com',
  location: 'Ahmedabad, Gujarat, India',
  headerScripts: '<!-- Paste Google AdSense Verification & GA4 <head> script here -->',
  footerScripts: '<!-- Optional footer analytics script -->',
  adsTxtContent: 'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0',
  adSlotsJson: {
    header: true,
    inContent: true,
    footer: true,
  },
};

export const INITIAL_CONTACT_MESSAGES = [
  {
    id: 'msg-1',
    name: 'Sneha Trivedi',
    email: 'sneha.t@example.com',
    subject: 'Guest Writer Inquiry (Gujarati Literature)',
    message: 'Hello team, I would love to contribute weekly personal essays in Gujarati. Is there a word count minimum?',
    isRead: false,
    createdAt: '2026-12-16T11:45:00Z',
  },
];

export const INITIAL_MEDIA = [
  {
    id: 'm-1',
    url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist desk with laptop showing structured editorial blog layout',
    format: 'WebP',
    dimensions: '1200x800',
    sizeKb: 84,
  },
  {
    id: 'm-2',
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Open notebook and fountain pen on wooden table for personal thought writing',
    format: 'WebP',
    dimensions: '1200x800',
    sizeKb: 72,
  },
];
