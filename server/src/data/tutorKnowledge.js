/**
 * Built-in demo knowledge base for the EduSaathi AI tutor.
 *
 * Used when no OpenAI API key is configured (the UI labels these answers as
 * "Demo tutor"). Each topic carries English, Hindi and Marathi content so the
 * tutor can answer in the student's preferred language offline.
 */

const L = (en, hi, mr) => ({ en, hi, mr });

export const TOPICS = [
  {
    key: 'machine-learning',
    title: L('Machine Learning', 'मशीन लर्निंग', 'मशीन लर्निंग'),
    keywords: ['machine learning', 'ml', 'supervised learning', 'unsupervised learning', 'training data', 'model', 'मशीन लर्निंग', 'मशीन लर्निंग'],
    summary: L(
      'Machine learning is a branch of artificial intelligence where computers learn patterns from data and make predictions without being explicitly programmed for every task.',
      'मशीन लर्निंग आर्टिफिशियल इंटेलिजेंस की एक शाखा है जिसमें कंप्यूटर डेटा से पैटर्न सीखते हैं और हर काम के लिए अलग से प्रोग्राम किए बिना भविष्यवाणी करते हैं।',
      'मशीन लर्निंग ही आर्टिफिशियल इंटेलिजन्सची एक शाखा आहे, जिथे संगणक डेटामधून पॅटर्न शिकतात आणि प्रत्येक कामासाठी वेगळे प्रोग्राम न करता अंदाज लावतात.'
    ),
    explain: L(
      'Instead of writing rules by hand, you show the computer many examples. The algorithm finds the patterns, builds a model, and uses that model on new data. The three main types are supervised learning (labelled examples), unsupervised learning (finding groups in unlabelled data) and reinforcement learning (learning from rewards).',
      'नियम हाथ से लिखने के बजाय आप कंप्यूटर को बहुत सारे उदाहरण दिखाते हैं। एल्गोरिदम पैटर्न ढूँढता है, एक मॉडल बनाता है और नए डेटा पर उसका उपयोग करता है। इसके तीन मुख्य प्रकार हैं: सुपरवाइज्ड लर्निंग (लेबल वाले उदाहरण), अनसुपरवाइज्ड लर्निंग (बिना लेबल डेटा में समूह ढूँढना) और रीइन्फोर्समेंट लर्निंग (इनाम से सीखना)।',
      'नियम हाताने लिहिण्याऐवजी तुम्ही संगणकाला अनेक उदाहरणे दाखवता. अल्गोरिदम पॅटर्न शोधतो, मॉडेल तयार करतो आणि नवीन डेटावर ते वापरतो. तीन मुख्य प्रकार आहेत: सुपरव्हाइज्ड लर्निंग (लेबल असलेली उदाहरणे), अनसुपरव्हाइज्ड लर्निंग (लेबल नसलेल्या डेटामध्ये गट शोधणे) आणि रीइन्फोर्समेंट लर्निंग (बक्षिसांवरून शिकणे).'
    ),
    example: L(
      'A spam filter is trained on thousands of emails marked "spam" or "not spam". It learns which words and patterns point to spam, and then flags new emails.',
      'स्पैम फ़िल्टर हज़ारों ईमेल पर प्रशिक्षित होता है जिन पर "स्पैम" या "स्पैम नहीं" लिखा होता है। वह उन शब्दों और पैटर्न को सीखता है जो स्पैम की ओर इशारा करते हैं और फिर नए ईमेल को चिह्नित करता है।',
      'स्पॅम फिल्टर हजारो ईमेलवर प्रशिक्षित केला जातो ज्यांवर "स्पॅम" किंवा "स्पॅम नाही" असे मार्क केलेले असते. तो स्पॅम दर्शवणारे शब्द आणि पॅटर्न शिकतो आणि मग नवीन ईमेल चिन्हांकित करतो.'
    ),
    steps: L(
      ['Collect and clean a labelled dataset.', 'Split it into training and test data.', 'Train the model to minimise error on the training data.', 'Evaluate it on the test data and use it to predict new cases.'],
      ['लेबल वाला डेटासेट इकट्ठा करें और साफ़ करें।', 'उसे ट्रेनिंग और टेस्ट डेटा में बाँटें।', 'ट्रेनिंग डेटा पर त्रुटि कम करने के लिए मॉडल को प्रशिक्षित करें।', 'टेस्ट डेटा पर मूल्यांकन करें और नए मामलों की भविष्यवाणी के लिए उसका उपयोग करें।'],
      ['लेबल असलेला डेटासेट गोळा करा आणि स्वच्छ करा.', 'तो ट्रेनिंग आणि टेस्ट डेटामध्ये विभागा.', 'ट्रेनिंग डेटावरील त्रुटी कमी करण्यासाठी मॉडेल प्रशिक्षित करा.', 'टेस्ट डेटावर मूल्यमापन करा आणि नवीन उदाहरणांसाठी त्याचा वापर करा.']
    ),
    hint: L(
      'Think of how you learned to recognise a friend\'s face: not from a rule book, but from seeing many examples. What would the "examples" and the "label" be in a spam filter?',
      'सोचिए कि आपने दोस्त का चेहरा कैसे पहचानना सीखा: नियम पुस्तिका से नहीं, बहुत सारे उदाहरण देखकर। स्पैम फ़िल्टर में "उदाहरण" और "लेबल" क्या होंगे?',
      'तुम्ही मित्राचा चेहरा कसा ओळखायला शिकलात याचा विचार करा: नियमांच्या पुस्तकातून नाही, तर अनेक उदाहरणे पाहून. स्पॅम फिल्टरमध्ये "उदाहरण" आणि "लेबल" काय असतील?'
    ),
    practice: L(
      ['What is the difference between supervised and unsupervised learning?', 'Why do we evaluate a model on test data instead of training data?'],
      ['सुपरवाइज्ड और अनसुपरवाइज्ड लर्निंग में क्या अंतर है?', 'हम मॉडल का मूल्यांकन ट्रेनिंग डेटा के बजाय टेस्ट डेटा पर क्यों करते हैं?'],
      ['सुपरव्हाइज्ड आणि अनसुपरव्हाइज्ड लर्निंगमध्ये काय फरक आहे?', 'आपण मॉडेलचे मूल्यमापन ट्रेनिंग डेटाऐवजी टेस्ट डेटावर का करतो?']
    ),
  },
  {
    key: 'neural-networks',
    title: L('Neural Networks', 'न्यूरल नेटवर्क', 'न्यूरल नेटवर्क'),
    keywords: ['neural network', 'neural networks', 'deep learning', 'neuron', 'layers', 'backpropagation', 'activation function', 'न्यूरल नेटवर्क', 'न्यूरल नेटवर्क'],
    summary: L(
      'A neural network is a model made of layers of small units ("neurons") that learn to transform inputs into outputs by adjusting their weights using examples.',
      'न्यूरल नेटवर्क छोटी इकाइयों ("न्यूरॉन") की परतों से बना एक मॉडल है जो उदाहरणों से अपने भार (वेट) बदलकर इनपुट को आउटपुट में बदलना सीखता है।',
      'न्यूरल नेटवर्क हा लहान एककांच्या ("न्यूरॉन") स्तरांनी बनलेला एक मॉडेल आहे, जो उदाहरणांवरून आपले वजन बदलून इनपुटचे आउटपुटमध्ये रूपांतर करायला शिकतो.'
    ),
    explain: L(
      'Each neuron takes numbers in, multiplies them by weights, adds a bias and applies an activation function. Layers are stacked: the first layer sees the raw input (for example pixels), hidden layers find features, and the output layer gives the prediction. Training uses backpropagation: the error is sent backwards and each weight is nudged to reduce it.',
      'हर न्यूरॉन कुछ संख्याएँ लेता है, उन्हें भार से गुणा करता है, एक बायस जोड़ता है और एक्टिवेशन फ़ंक्शन लगाता है। परतें एक के ऊपर एक होती हैं: पहली परत कच्चा इनपुट देखती है, छिपी परतें विशेषताएँ ढूँढती हैं और आउटपुट परत भविष्यवाणी देती है। प्रशिक्षण में बैकप्रोपैगेशन होता है: त्रुटि पीछे की ओर भेजी जाती है और हर भार को थोड़ा बदला जाता है।',
      'प्रत्येक न्यूरॉन काही संख्या घेतो, त्यांना वजनाने गुणतो, बायस मिळवतो आणि एक्टिव्हेशन फंक्शन लावतो. स्तर एकावर एक असतात: पहिला स्तर कच्चे इनपुट पाहतो, छुपे स्तर वैशिष्ट्ये शोधतात आणि आउटपुट स्तर अंदाज देतो. प्रशिक्षणात बॅकप्रोपॅगेशन होते: त्रुटी मागे पाठवली जाते आणि प्रत्येक वजन थोडे बदलले जाते.'
    ),
    example: L(
      'To recognise handwritten digits, the input layer receives the pixels of a 28×28 image, two hidden layers learn edges and shapes, and the output layer gives a score for each digit 0–9.',
      'हस्तलिखित अंक पहचानने के लिए इनपुट परत 28×28 चित्र के पिक्सेल लेती है, दो छिपी परतें किनारे और आकृतियाँ सीखती हैं, और आउटपुट परत हर अंक 0–9 के लिए स्कोर देती है।',
      'हस्तलिखित अंक ओळखण्यासाठी इनपुट स्तर 28×28 प्रतिमेचे पिक्सेल घेतो, दोन छुपे स्तर कडा आणि आकार शिकतात आणि आउटपुट स्तर प्रत्येक अंक 0–9 साठी गुण देतो.'
    ),
    steps: L(
      ['Pass the input forward through the layers to get a prediction.', 'Compare the prediction with the correct answer using a loss function.', 'Send the error backwards with backpropagation.', 'Update weights with gradient descent and repeat.'],
      ['परतों से इनपुट आगे भेजकर भविष्यवाणी प्राप्त करें।', 'लॉस फ़ंक्शन से भविष्यवाणी और सही उत्तर की तुलना करें।', 'बैकप्रोपैगेशन से त्रुटि पीछे भेजें।', 'ग्रेडिएंट डिसेंट से भार अपडेट करें और दोहराएँ।'],
      ['स्तरांतून इनपुट पुढे पाठवून अंदाज घ्या.', 'लॉस फंक्शनने अंदाज आणि बरोबर उत्तराची तुलना करा.', 'बॅकप्रोपॅगेशनने त्रुटी मागे पाठवा.', 'ग्रेडियंट डिसेंटने वजने अपडेट करा आणि पुन्हा करा.']
    ),
    hint: L(
      'Think of each weight as "how important is this input?" Start by asking: what does one single neuron calculate before the activation function?',
      'हर भार को "यह इनपुट कितना महत्वपूर्ण है?" की तरह सोचिए। पहले पूछिए: एक्टिवेशन फ़ंक्शन से पहले एक न्यूरॉन क्या गणना करता है?',
      'प्रत्येक वजनाला "हे इनपुट किती महत्त्वाचे आहे?" असे समजा. आधी विचार करा: एक्टिव्हेशन फंक्शनपूर्वी एक न्यूरॉन काय गणना करतो?'
    ),
    practice: L(
      ['What does an activation function do in a neural network?', 'Explain backpropagation in one sentence.'],
      ['न्यूरल नेटवर्क में एक्टिवेशन फ़ंक्शन क्या करता है?', 'बैकप्रोपैगेशन को एक वाक्य में समझाइए।'],
      ['न्यूरल नेटवर्कमध्ये एक्टिव्हेशन फंक्शन काय करते?', 'बॅकप्रोपॅगेशन एका वाक्यात सांगा.']
    ),
  },
  {
    key: 'photosynthesis',
    title: L('Photosynthesis', 'प्रकाश संश्लेषण', 'प्रकाशसंश्लेषण'),
    keywords: ['photosynthesis', 'chlorophyll', 'stomata', 'chloroplast', 'प्रकाश संश्लेषण', 'प्रकाशसंश्लेषण', 'पर्णहरित'],
    summary: L(
      'Photosynthesis is the process by which green plants make glucose from carbon dioxide and water using light energy absorbed by chlorophyll. Oxygen is released as a by-product.',
      'प्रकाश संश्लेषण वह प्रक्रिया है जिसमें हरे पौधे क्लोरोफिल द्वारा अवशोषित प्रकाश ऊर्जा से कार्बन डाइऑक्साइड और पानी से ग्लूकोज़ बनाते हैं। ऑक्सीजन उप-उत्पाद के रूप में निकलती है।',
      'प्रकाशसंश्लेषण ही ती प्रक्रिया आहे ज्यामध्ये हिरव्या वनस्पती क्लोरोफिलने शोषलेल्या प्रकाश ऊर्जेने कार्बन डायऑक्साइड आणि पाण्यापासून ग्लुकोज तयार करतात. ऑक्सिजन उप-उत्पादन म्हणून बाहेर पडते.'
    ),
    explain: L(
      'It happens in the chloroplasts of leaf cells. Water enters through the roots, carbon dioxide diffuses in through the stomata, and chlorophyll captures sunlight. The overall equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. The light reactions split water and release oxygen; the Calvin cycle uses that energy to fix carbon dioxide into glucose.',
      'यह पत्ती की कोशिकाओं के क्लोरोप्लास्ट में होता है। पानी जड़ों से आता है, कार्बन डाइऑक्साइड रंध्रों (स्टोमैटा) से अंदर आती है और क्लोरोफिल सूर्य के प्रकाश को पकड़ता है। कुल समीकरण है 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂। प्रकाश अभिक्रिया पानी को तोड़ती है और ऑक्सीजन छोड़ती है; केल्विन चक्र उस ऊर्जा से कार्बन डाइऑक्साइड को ग्लूकोज़ में बदलता है।',
      'हे पानाच्या पेशींमधील क्लोरोप्लास्टमध्ये घडते. पाणी मुळांतून येते, कार्बन डायऑक्साइड पर्णरंध्रांतून आत येते आणि क्लोरोफिल सूर्यप्रकाश पकडते. एकूण समीकरण आहे 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. प्रकाश अभिक्रिया पाणी फोडते आणि ऑक्सिजन सोडते; कॅल्विन चक्र त्या ऊर्जेने कार्बन डायऑक्साइडचे ग्लुकोजमध्ये रूपांतर करते.'
    ),
    example: L(
      'A leaf takes in carbon dioxide through its stomata, water travels up the stem in the xylem, and sunlight absorbed by chlorophyll drives the reaction that makes glucose for growth.',
      'एक पत्ती अपने रंध्रों से कार्बन डाइऑक्साइड लेता है, पानी तने में ज़ाइलम से ऊपर जाता है, और क्लोरोफिल द्वारा अवशोषित सूर्यप्रकाश वह अभिक्रिया चलाता है जो वृद्धि के लिए ग्लूकोज़ बनाती है।',
      'पाना त्याच्या पर्णरंध्रांतून कार्बन डायऑक्साइड घेतो, पाणी खोडातील जाईलममधून वर जाते आणि क्लोरोफिलने शोषलेला सूर्यप्रकाश वाढीसाठी ग्लुकोज तयार करणारी अभिक्रिया चालवतो.'
    ),
    steps: L(
      ['Light is absorbed by chlorophyll in the chloroplast.', 'Water is split, releasing oxygen (light reactions).', 'The Calvin cycle uses the energy to turn carbon dioxide into glucose.'],
      ['क्लोरोप्लास्ट में क्लोरोफिल प्रकाश को अवशोषित करता है।', 'पानी टूटता है और ऑक्सीजन निकलती है (प्रकाश अभिक्रिया)।', 'केल्विन चक्र उस ऊर्जा से कार्बन डाइऑक्साइड को ग्लूकोज़ में बदलता है।'],
      ['क्लोरोप्लास्टमधील क्लोरोफिल प्रकाश शोषून घेते.', 'पाणी फुटते आणि ऑक्सिजन बाहेर पडते (प्रकाश अभिक्रिया).', 'कॅल्विन चक्र त्या ऊर्जेने कार्बन डायऑक्साइडचे ग्लुकोजमध्ये रूपांतर करते.']
    ),
    hint: L(
      'What three things does a plant need for photosynthesis, and what two things does it produce? Look at the equation 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ and try to name each part.',
      'प्रकाश संश्लेषण के लिए पौधे को किन तीन चीज़ों की ज़रूरत है और वह किन दो चीज़ों का उत्पादन करता है? समीकरण 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ देखिए और हर भाग का नाम बताइए।',
      'प्रकाशसंश्लेषणासाठी वनस्पतीला कोणत्या तीन गोष्टी लागतात आणि ती कोणत्या दोन गोष्टी तयार करते? 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ हे समीकरण पाहा आणि प्रत्येक भागाचे नाव सांगा.'
    ),
    practice: L(
      ['Which gas do plants take in during photosynthesis?', 'Name the two stages of photosynthesis and where each happens.'],
      ['प्रकाश संश्लेषण में पौधे कौन-सी गैस अंदर लेते हैं?', 'प्रकाश संश्लेषण की दो अवस्थाओं के नाम और उनके स्थान बताइए।'],
      ['प्रकाशसंश्लेषणात वनस्पती कोणता वायू आत घेतात?', 'प्रकाशसंश्लेषणाच्या दोन अवस्थांची नावे आणि त्या कोठे घडतात ते सांगा.']
    ),
  },
  {
    key: 'arrays',
    title: L('Arrays', 'ऐरे (सरणी)', 'ऍरे (सरणी)'),
    keywords: ['array', 'arrays', 'index', 'indices', 'ऐरे', 'सरणी', 'ऍरे'],
    summary: L(
      'An array stores a collection of items in order under one name, and each item is reached by its index. Indexing starts at 0.',
      'ऐरे एक ही नाम के नीचे क्रम से कई आइटम रखता है और हर आइटम उसके इंडेक्स से पहुँचा जाता है। इंडेक्स 0 से शुरू होता है।',
      'ऍरे एकाच नावाखाली क्रमाने अनेक घटक ठेवतो आणि प्रत्येक घटक त्याच्या इंडेक्सने उपलब्ध होतो. इंडेक्स 0 पासून सुरू होतो.'
    ),
    explain: L(
      'Elements sit next to each other in memory, so reading arr[i] takes constant time O(1). Searching an unsorted array is O(n), while binary search on a sorted array is O(log n). Inserting or removing in the middle is O(n) because the remaining elements must shift.',
      'एलिमेंट मेमोरी में एक-दूसरे के पास होते हैं, इसलिए arr[i] पढ़ने में स्थिर समय O(1) लगता है। अनसॉर्टेड ऐरे में खोज O(n) है, जबकि सॉर्टेड ऐरे पर बाइनरी सर्च O(log n) है। बीच में जोड़ने या हटाने पर O(n) लगता है क्योंकि बाकी एलिमेंट को खिसकना पड़ता है।',
      'घटक मेमरीमध्ये शेजारी असतात, म्हणून arr[i] वाचण्यास स्थिर वेळ O(1) लागतो. न सोर्ट केलेल्या ऍरेमध्ये शोध O(n) आहे, तर सोर्ट केलेल्या ऍरेमध्ये बायनरी सर्च O(log n) आहे. मध्यभागी घालणे किंवा काढणे O(n) आहे कारण उर्वरित घटक सरकवावे लागतात.'
    ),
    example: L(
      'In marks = [72, 85, 90, 64], marks[1] is 85 and the length is 4. A loop over the array can compute the average: (72 + 85 + 90 + 64) / 4 = 77.75.',
      'marks = [72, 85, 90, 64] में marks[1] = 85 है और लंबाई 4 है। ऐरे पर लूप चलाकर औसत निकाला जा सकता है: (72 + 85 + 90 + 64) / 4 = 77.75।',
      'marks = [72, 85, 90, 64] मध्ये marks[1] = 85 आहे आणि लांबी 4 आहे. ऍरेवर लूप चालवून सरासरी काढता येते: (72 + 85 + 90 + 64) / 4 = 77.75.'
    ),
    steps: L(
      ['Identify the index of the item you want (remember it starts at 0).', 'Read or write arr[index] directly.', 'To scan all items, loop from 0 to length − 1.'],
      ['जिस आइटम को चाहते हैं उसका इंडेक्स पहचानें (याद रखें, यह 0 से शुरू होता है)।', 'arr[index] को सीधे पढ़ें या लिखें।', 'सभी आइटम देखने के लिए 0 से length − 1 तक लूप चलाएँ।'],
      ['हव्या असलेल्या घटकाचा इंडेक्स ओळखा (लक्षात ठेवा, तो 0 पासून सुरू होतो).', 'arr[index] थेट वाचा किंवा लिहा.', 'सर्व घटक पाहण्यासाठी 0 ते length − 1 पर्यंत लूप चालवा.']
    ),
    hint: L(
      'Remember that indexing starts at 0, not 1. If an array has 4 items, what indexes exist, and what is arr[2] for [10, 20, 30, 40]?',
      'याद रखिए कि इंडेक्स 0 से शुरू होता है, 1 से नहीं। यदि ऐरे में 4 आइटम हैं, तो कौन-से इंडेक्स होंगे और [10, 20, 30, 40] के लिए arr[2] क्या होगा?',
      'लक्षात ठेवा इंडेक्स 0 पासून सुरू होतो, 1 पासून नाही. ऍरेमध्ये 4 घटक असल्यास कोणते इंडेक्स असतील आणि [10, 20, 30, 40] साठी arr[2] काय असेल?'
    ),
    practice: L(
      ['What is the time complexity of accessing an array element by index?', 'Why is binary search faster than linear search on a sorted array?'],
      ['इंडेक्स से ऐरे एलिमेंट पढ़ने की समय जटिलता क्या है?', 'सॉर्टेड ऐरे पर बाइनरी सर्च रैखिक खोज से तेज़ क्यों है?'],
      ['इंडेक्सने ऍरे घटक वाचण्याची वेळ जटिलता काय आहे?', 'सोर्ट केलेल्या ऍरेवर बायनरी सर्च रेषीय शोधापेक्षा वेगवान का आहे?']
    ),
  },
  {
    key: 'linked-list',
    title: L('Linked Lists', 'लिंक्ड लिस्ट', 'लिंक्ड लिस्ट'),
    keywords: ['linked list', 'linked lists', 'node', 'pointer', 'singly linked', 'doubly linked', 'लिंक्ड लिस्ट'],
    summary: L(
      'A linked list stores items in nodes, where each node holds a value and a pointer to the next node. Nodes are not stored next to each other in memory.',
      'लिंक्ड लिस्ट आइटम को नोड्स में रखती है, जहाँ हर नोड में एक मान और अगले नोड का पॉइंटर होता है। नोड्स मेमोरी में एक-दूसरे के पास नहीं होते।',
      'लिंक्ड लिस्ट घटक नोड्समध्ये ठेवते, जिथे प्रत्येक नोडमध्ये एक मूल्य आणि पुढील नोडचा पॉइंटर असतो. नोड्स मेमरीमध्ये शेजारी नसतात.'
    ),
    explain: L(
      'Because nodes are connected by pointers, inserting at the front or after a known node is O(1). However, you cannot jump to index i — reaching an item takes O(n) traversal from the head. Arrays win at random access; linked lists win at frequent insertion and deletion.',
      'नोड्स पॉइंटर से जुड़े होते हैं, इसलिए आगे या किसी ज्ञात नोड के बाद जोड़ना O(1) है। लेकिन आप सीधे इंडेक्स i तक नहीं पहुँच सकते — किसी आइटम तक पहुँचने में हेड से O(n) ट्रैवर्सल लगता है। रैंडम एक्सेस में ऐरे बेहतर है; बार-बार जोड़ने-हटाने में लिंक्ड लिस्ट।',
      'नोड पॉइंटरने जोडलेले असतात, म्हणून सुरुवातीला किंवा ओळखल्या नोडनंतर घालणे O(1) आहे. पण तुम्ही थेट इंडेक्स i वर जाऊ शकत नाही — घटकापर्यंत पोहोचायला हेडपासून O(n) फिरावे लागते. रँडम ॲक्सेसमध्ये ऍरे चांगला; वारंवार घालणे-काढणे यात लिंक्ड लिस्ट चांगली.'
    ),
    example: L(
      'A singly linked list with nodes A → B → C can insert D after B by changing just one pointer: B.next = D and D.next = C. In an array, C would have to be shifted.',
      'A → B → C वाली सिंगली लिंक्ड लिस्ट में B के बाद D जोड़ने के लिए केवल एक पॉइंटर बदलना होगा: B.next = D और D.next = C। ऐरे में C को खिसकाना पड़ता।',
      'A → B → C अशा सिंगली लिंक्ड लिस्टमध्ये B नंतर D घालायला फक्त एक पॉइंटर बदलावा लागतो: B.next = D आणि D.next = C. ऍरेमध्ये C ला सरकवावे लागते.'
    ),
    steps: L(
      ['Create a new node with the value and the correct next pointer.', 'Point the previous node\'s next pointer to the new node.', 'Update the tail or head if the list was empty or you inserted at the ends.'],
      ['मान और सही next पॉइंटर वाला नया नोड बनाएँ।', 'पिछले नोड का next पॉइंटर नए नोड पर सेट करें।', 'यदि सूची खाली थी या आपने सिरे पर जोड़ा है, तो tail या head अपडेट करें।'],
      ['मूल्य आणि योग्य next पॉइंटर असलेला नवीन नोड तयार करा.', 'आधीच्या नोडचा next पॉइंटर नवीन नोडकडे निर्देशित करा.', 'लिस्ट रिकामी असल्यास किंवा टोकाला घातल्यास head किंवा tail अपडेट करा.']
    ),
    hint: L(
      'A linked list does not use positions in memory. Ask yourself: to reach the 5th node, how many nodes must you pass through, and why does that make access O(n)?',
      'लिंक्ड लिस्ट मेमोरी में स्थान नहीं देती। सोचिए: 5वें नोड तक पहुँचने के लिए कितने नोड से गुज़रना होगा और इससे एक्सेस O(n) क्यों होता है?',
      'लिंक्ड लिस्ट मेमरीमध्ये स्थान वापरत नाही. विचार करा: 5व्या नोडपर्यंत पोहोचायला किती नोडमधून जावे लागेल आणि त्यामुळे ॲक्सेस O(n) का होतो?'
    ),
    practice: L(
      ['What is the time complexity of inserting at the head of a singly linked list?', 'Give one situation where an array is a better choice than a linked list.'],
      ['सिंगली लिंक्ड लिस्ट के शीर्ष पर जोड़ने की समय जटिलता क्या है?', 'एक स्थिति बताइए जहाँ ऐरे लिंक्ड लिस्ट से बेहतर विकल्प है।'],
      ['सिंगली लिंक्ड लिस्टच्या डोक्यावर घालण्याची वेळ जटिलता काय आहे?', 'ऍरे लिंक्ड लिस्टपेक्षा चांगला पर्याय असलेली एक स्थिती सांगा.']
    ),
  },
  {
    key: 'sorting',
    title: L('Sorting Algorithms', 'सॉर्टिंग एल्गोरिदम', 'सॉर्टिंग अल्गोरिदम'),
    keywords: ['sorting', 'sort', 'bubble sort', 'insertion sort', 'merge sort', 'quick sort', 'selection sort', 'सॉर्टिंग', 'सॉर्ट'],
    summary: L(
      'Sorting means arranging data in order — for example smallest to largest. Algorithms differ in speed and in how much extra memory they need.',
      'सॉर्टिंग का अर्थ है डेटा को क्रम में लगाना, जैसे छोटे से बड़े। अल्गोरिदम गति और अतिरिक्त मेमोरी में अलग होते हैं।',
      'सॉर्टिंग म्हणजे डेटा क्रमाने लावणे, उदा. लहानापासून मोठ्यापर्यंत. अल्गोरिदम वेग आणि अतिरिक्त मेमरीच्या वापरात वेगळे असतात.'
    ),
    explain: L(
      'Bubble, insertion and selection sort take O(n²) time and are fine for small lists. Merge sort and quick sort use divide and conquer and average O(n log n). Merge sort is stable and needs O(n) extra space; quick sort sorts in place but can degrade to O(n²) if the pivot is poor.',
      'बबल, इंसर्शन और सिलेक्शन सॉर्ट O(n²) समय लेते हैं और छोटी सूचियों के लिए ठीक हैं। मर्ज सॉर्ट और क्विक सॉर्ट डिवाइड-एंड-कॉन्कर का उपयोग करते हैं और औसत O(n log n) लेते हैं। मर्ज सॉर्ट स्थिर है और O(n) अतिरिक्त स्थान चाहिए; क्विक सॉर्ट जगह पर करता है पर खराब पिवट पर O(n²) तक जा सकता है।',
      'बबल, इन्सर्शन आणि सिलेक्शन सॉर्ट O(n²) वेळ घेतात आणि लहान यादीसाठी ठीक आहेत. मर्ज सॉर्ट आणि क्विक सॉर्ट डिव्हाइड-अँड-कॉन्क्वर वापरतात आणि सरासरी O(n log n) वेळ घेतात. मर्ज सॉर्ट स्थिर आहे आणि O(n) अतिरिक्त जागा लागते; क्विक सॉर्ट जागेतच करते पण खराब पिव्हट असल्यास O(n²) पर्यंत जाऊ शकते.'
    ),
    example: L(
      'Sorting [5, 2, 9, 1] with bubble sort: compare 5 and 2 → swap → [2, 5, 9, 1]; compare 5 and 9 → no swap; compare 9 and 1 → swap → [2, 5, 1, 9]; repeat passes until no swaps happen → [1, 2, 5, 9].',
      '[5, 2, 9, 1] को बबल सॉर्ट से छाँटना: 5 और 2 की तुलना → अदल-बदल → [2, 5, 9, 1]; 5 और 9 → कोई बदलाव नहीं; 9 और 1 → अदल-बदल → [2, 5, 1, 9]; ऐसे पास दोहराएँ जब तक कोई अदल-बदल न हो → [1, 2, 5, 9]।',
      '[5, 2, 9, 1] बबल सॉर्टने लावायचे: 5 आणि 2 यांची तुलना → अदलाबदल → [2, 5, 9, 1]; 5 आणि 9 → बदल नाही; 9 आणि 1 → अदलाबदल → [2, 5, 1, 9]; कोणताही बदल होत नाही तोपर्यंत फेऱ्या पुन्हा करा → [1, 2, 5, 9].'
    ),
    steps: L(
      ['Pick an algorithm based on the size of the data and memory available.', 'For small lists, a simple O(n²) sort is enough; for large lists use merge or quick sort.', 'Compare adjacent or partitioned items, swap or merge, and repeat until the list is ordered.'],
      ['डेटा के आकार और उपलब्ध मेमोरी के अनुसार एल्गोरिदम चुनें।', 'छोटी सूची के लिए सरल O(n²) सॉर्ट पर्याप्त है; बड़ी सूची के लिए मर्ज या क्विक सॉर्ट चुनें।', 'आस-पास या विभाजित आइटम की तुलना करें, अदल-बदल या मर्ज करें और सूची क्रम में आने तक दोहराएँ।'],
      ['डेटाचा आकार आणि उपलब्ध मेमरीनुसार अल्गोरिदम निवडा.', 'लहान यादीसाठी साधा O(n²) सॉर्ट पुरतो; मोठ्या यादीसाठी मर्ज किंवा क्विक सॉर्ट निवडा.', 'शेजारील किंवा विभागलेल्या घटकांची तुलना करा, अदलाबदल किंवा मर्ज करा आणि यादी क्रमाने येईपर्यंत पुन्हा करा.']
    ),
    hint: L(
      'Ask yourself how many comparisons bubble sort makes for n items: in each pass it compares neighbouring pairs. Try n = 4 and count the passes before the list is sorted.',
      'सोचिए कि n आइटम के लिए बबल सॉर्ट कितनी तुलनाएँ करता है: हर पास में पड़ोसी जोड़ों की तुलना होती है। n = 4 लेकर गिनिए कि सूची क्रम में आने से पहले कितने पास लगेंगे।',
      'विचार करा n घटकांसाठी बबल सॉर्ट किती तुलना करतो: प्रत्येक फेरीत शेजारी जोड्यांची तुलना होते. n = 4 घेऊन यादी क्रमाने येण्यापूर्वी किती फेऱ्या लागतील ते मोजा.'
    ),
    practice: L(
      ['What is the average time complexity of merge sort?', 'Which sorting algorithm would you choose for a nearly sorted array and why?'],
      ['मर्ज सॉर्ट की औसत समय जटिलता क्या है?', 'लगभग क्रम में लगी सूची के लिए आप कौन-सा सॉर्टिंग एल्गोरिदम चुनेंगे और क्यों?'],
      ['मर्ज सॉर्टची सरासरी वेळ जटिलता काय आहे?', 'जवळपास क्रमाने असलेल्या यादीसाठी तुम्ही कोणता सॉर्टिंग अल्गोरिदम निवडाल आणि का?']
    ),
  },
  {
    key: 'database-normalization',
    title: L('Database Normalization', 'डेटाबेस नॉर्मलाइजेशन', 'डेटाबेस नॉर्मलायझेशन'),
    keywords: ['normalization', 'normalisation', 'normal form', '1nf', '2nf', '3nf', 'redundancy', 'नॉर्मलाइजेशन', 'नॉर्मलायझेशन'],
    summary: L(
      'Normalization is the process of organising tables to reduce repeated data and avoid update errors. It moves data into small related tables linked by keys.',
      'नॉर्मलाइजेशन तालिकाओं को इस तरह व्यवस्थित करने की प्रक्रिया है जिससे दोहराया डेटा कम हो और अपडेट में गलती न हो। यह डेटा को कुंजी से जुड़ी छोटी तालिकाओं में बाँटता है।',
      'नॉर्मलायझेशन म्हणजे सारण्या अशा रीतीने व्यवस्थित करणे की पुनरावृत्त डेटा कमी होईल आणि अपडेटच्या चुका टळतील. ते डेटा कीने जोडलेल्या लहान सारण्यांमध्ये विभागते.'
    ),
    explain: L(
      '1NF: every cell holds one value (no lists inside a column). 2NF: 1NF plus no partial dependency — a non-key column must not depend on only part of a composite key. 3NF: 2NF plus no transitive dependency — a non-key column must not depend on another non-key column. Good normalization reduces redundancy and anomalies.',
      '1NF: हर सेल में एक ही मान हो (कॉलम में सूची नहीं)। 2NF: 1NF के साथ कोई आंशिक निर्भरता न हो — नॉन-की कॉलम कम्पोजिट कुंजी के केवल एक भाग पर निर्भर न हो। 3NF: 2NF के साथ कोई ट्रांज़िटिव निर्भरता न हो — नॉन-की कॉलम किसी दूसरे नॉन-की कॉलम पर निर्भर न हो। अच्छा नॉर्मलाइजेशन दोहराव और विसंगतियाँ कम करता है।',
      '1NF: प्रत्येक सेलमध्ये एकच मूल्य असावे (कॉलममध्ये यादी नाही). 2NF: 1NF सोबत आंशिक अवलंबन नसावे — नॉन-की कॉलम संयुक्त कीच्या एका भागावर अवलंबून नसावा. 3NF: 2NF सोबत संक्रमित अवलंबन नसावे — नॉन-की कॉलम दुसऱ्या नॉन-की कॉलमवर अवलंबून नसावा. चांगल्या नॉर्मलायझेशनमुळे पुनरावृत्ती आणि विसंगती कमी होतात.'
    ),
    example: L(
      'A table orders(student_id, student_name, course_id, course_name) repeats the course name in every row. Splitting it into students(id, name), courses(id, name) and enrollments(student_id, course_id) removes that repetition and puts it in 3NF.',
      'तालिका orders(student_id, student_name, course_id, course_name) हर पंक्ति में कोर्स का नाम दोहराती है। उसे students(id, name), courses(id, name) और enrollments(student_id, course_id) में बाँटने से दोहराव हट जाता है और यह 3NF में आ जाती है।',
      'orders(student_id, student_name, course_id, course_name) ही सारणी प्रत्येक ओळीत कोर्सचे नाव पुन्हा लावते. ती students(id, name), courses(id, name) आणि enrollments(student_id, course_id) मध्ये विभागल्यास पुनरावृत्ती जाते आणि ती 3NF मध्ये येते.'
    ),
    steps: L(
      ['Check 1NF: make every cell atomic — split lists into separate rows.', 'Check 2NF: remove columns that depend on only part of a composite key.', 'Check 3NF: remove columns that depend on other non-key columns; link the new tables with foreign keys.'],
      ['1NF जाँचें: हर सेल को परमाणु बनाइए — सूचियों को अलग पंक्तियों में बाँटें।', '2NF जाँचें: जो कॉलम कम्पोजिट कुंजी के केवल एक भाग पर निर्भर हैं, उन्हें हटाएँ।', '3NF जाँचें: जो कॉलम दूसरे नॉन-की कॉलम पर निर्भर हैं, उन्हें हटाएँ; नई तालिकाओं को फ़ॉरेन की से जोड़ें।'],
      ['1NF तपासा: प्रत्येक सेल अण्वंत करा — याद्या वेगळ्या ओळींमध्ये विभागा.', '2NF तपासा: संयुक्त कीच्या एका भागावर अवलंबून असलेले कॉलम काढा.', '3NF तपासा: दुसऱ्या नॉन-की कॉलमवर अवलंबून असलेले कॉलम काढा; नवीन सारण्या फॉरेन कीने जोडा.']
    ),
    hint: L(
      'If the same course name is typed in twenty rows of one table, what happens when its spelling changes? Ask which column depends on which, and try to find a repeating group first.',
      'यदि एक ही कोर्स का नाम एक तालिका की बीस पंक्तियों में लिखा हो, तो उसकी वर्तनी बदलने पर क्या होगा? पहले पूछिए कौन-सा कॉलम किस पर निर्भर है और दोहराया समूह ढूँढिए।',
      'एका सारणीत कोर्सचे नाव वीस ओळींमध्ये लिहिले असेल, तर त्याचे स्पेलिंग बदलल्यावर काय होते? आधी विचार करा कोणता कॉलम कोणावर अवलंबून आहे आणि पुनरावृत्त गट शोधा.'
    ),
    practice: L(
      ['What is a transitive dependency and which normal form removes it?', 'Give one advantage and one disadvantage of normalization.'],
      ['ट्रांज़िटिव निर्भरता क्या है और कौन-सा नॉर्मल फ़ॉर्म उसे हटाता है?', 'नॉर्मलाइजेशन का एक लाभ और एक नुकसान बताइए।'],
      ['संक्रमित अवलंबन काय आहे आणि कोणता नॉर्मल फॉर्म ते काढतो?', 'नॉर्मलायझेशनचा एक फायदा आणि एक तोटा सांगा.']
    ),
  },
  {
    key: 'sql-joins',
    title: L('SQL Joins', 'SQL जॉइन', 'SQL जॉइन'),
    keywords: ['sql join', 'sql joins', 'join', 'inner join', 'left join', 'outer join', 'sql', 'जॉइन'],
    summary: L(
      'A SQL JOIN combines rows from two tables using a common column, usually a primary key and a foreign key.',
      'SQL जॉइन एक सामान्य कॉलम (आमतौर पर प्राइमरी की और फ़ॉरेन की) का उपयोग करके दो तालिकाओं की पंक्तियाँ जोड़ता है।',
      'SQL जॉइन सामान्य कॉलम (सहसा प्राइमरी की आणि फॉरेन की) वापरून दोन सारण्यांच्या ओळी जोडतो.'
    ),
    explain: L(
      'INNER JOIN returns only rows that match in both tables. LEFT JOIN returns every row of the left table plus matches from the right (NULL if none). RIGHT JOIN is the mirror image. FULL OUTER JOIN returns unmatched rows from both sides. The ON clause says how rows are matched, for example students.id = marks.student_id.',
      'INNER JOIN केवल वे पंक्तियाँ लौटाता है जो दोनों तालिकाओं में मेल खाती हैं। LEFT JOIN बाईं तालिका की हर पंक्ति और दाईं से मेल देता है (न होने पर NULL)। RIGHT JOIN इसका उल्टा है। FULL OUTER JOIN दोनों ओर की बिना मेल वाली पंक्तियाँ देता है। ON क्लॉज़ बताता है कि पंक्तियाँ कैसे मिलें, जैसे students.id = marks.student_id।',
      'INNER JOIN फक्त दोन्ही सारण्यांमध्ये जुळणाऱ्या ओळी परत देतो. LEFT JOIN डाव्या सारणीची प्रत्येक ओळ आणि उजव्या कडून जुळणारी ओळ देते (नसल्यास NULL). RIGHT JOIN याच्या उलट आहे. FULL OUTER JOIN दोन्ही बाजूंच्या न जुळणाऱ्या ओळी देते. ON क्लॉज ओळी कशा जुळवायच्या ते सांगते, उदा. students.id = marks.student_id.'
    ),
    example: L(
      'SELECT students.name, marks.score FROM students JOIN marks ON students.id = marks.student_id; returns the name and score of every student who has a mark. Switch JOIN to LEFT JOIN to include students with no marks too.',
      'SELECT students.name, marks.score FROM students JOIN marks ON students.id = marks.student_id; हर उस छात्र का नाम और स्कोर देता है जिसके अंक हैं। जिन छात्रों के अंक नहीं हैं उन्हें भी शामिल करने के लिए JOIN की जगह LEFT JOIN लिखें।',
      'SELECT students.name, marks.score FROM students JOIN marks ON students.id = marks.student_id; गुण असलेल्या प्रत्येक विद्यार्थ्याचे नाव आणि गुण देते. गुण नसलेल्या विद्यार्थ्यांनाही घ्यायचे असल्यास JOIN ऐवजी LEFT JOIN लिहा.'
    ),
    steps: L(
      ['Choose the two tables and the column that links them.', 'Write SELECT columns FROM t1 JOIN t2 ON t1.key = t2.key.', 'Pick INNER, LEFT or RIGHT depending on whether unmatched rows should appear.'],
      ['दो तालिकाएँ और उन्हें जोड़ने वाला कॉलम चुनें।', 'SELECT कॉलम FROM t1 JOIN t2 ON t1.key = t2.key लिखें।', 'बिना मेल वाली पंक्तियाँ दिखानी हैं या नहीं, इसके अनुसार INNER, LEFT या RIGHT चुनें।'],
      ['दोन सारण्या आणि त्यांना जोडणारा कॉलम निवडा.', 'SELECT कॉलम FROM t1 JOIN t2 ON t1.key = t2.key लिहा.', 'न जुळणाऱ्या ओळी दाखवायच्या आहेत का यानुसार INNER, LEFT किंवा RIGHT निवडा.']
    ),
    hint: L(
      'Before writing the query, ask: which column exists in both tables? Then decide whether you want only matching rows or all rows from one side. What would LEFT JOIN return for a student with no marks?',
      'क्वेरी लिखने से पहले पूछिए: कौन-सा कॉलम दोनों तालिकाओं में है? फिर तय करें कि केवल मेल वाली पंक्तियाँ चाहिए या एक ओर की सभी। बिना अंक वाले छात्र के लिए LEFT JOIN क्या लौटाएगा?',
      'क्वेरी लिहिण्यापूर्वी विचार करा: कोणता कॉलम दोन्ही सारण्यांमध्ये आहे? मग ठरवा फक्त जुळणाऱ्या ओळी हव्यात की एका बाजूच्या सर्व. गुण नसलेल्या विद्यार्थ्यासाठी LEFT JOIN काय परत देईल?'
    ),
    practice: L(
      ['What is the difference between INNER JOIN and LEFT JOIN?', 'Write a query that lists each student and their score using two tables.'],
      ['INNER JOIN और LEFT JOIN में क्या अंतर है?', 'दो तालिकाओं का उपयोग करके हर छात्र और उसका स्कोर सूचीबद्ध करने वाली क्वेरी लिखिए।'],
      ['INNER JOIN आणि LEFT JOIN मध्ये काय फरक आहे?', 'दोन सारण्या वापरून प्रत्येक विद्यार्थी आणि त्याचे गुण दाखवणारी क्वेरी लिहा.']
    ),
  },
  {
    key: 'oop',
    title: L('Object-Oriented Programming', 'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग', 'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग'),
    keywords: ['oop', 'object oriented', 'object-oriented', 'class', 'object', 'inheritance', 'encapsulation', 'polymorphism', 'abstraction', 'ऑब्जेक्ट ओरिएंटेड', 'क्लास'],
    summary: L(
      'Object-oriented programming organises code into classes and objects. A class is a blueprint; an object is one thing built from that blueprint.',
      'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग कोड को क्लास और ऑब्जेक्ट में व्यवस्थित करती है। क्लास एक ब्लूप्रिंट है; ऑब्जेक्ट उस ब्लूप्रिंट से बनी एक चीज़ है।',
      'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग कोडला क्लास आणि ऑब्जेक्टमध्ये व्यवस्थित करते. क्लास हा एक ब्लूप्रिंट आहे; ऑब्जेक्ट त्या ब्लूप्रिंटपासून तयार केलेली एक गोष्ट आहे.'
    ),
    explain: L(
      'The four pillars are encapsulation (keeping data and the methods that use it together, hidden from outside), abstraction (showing only what matters), inheritance (a child class reuses a parent class) and polymorphism (the same method name behaves differently for different classes). For example, class Dog extends Animal and overrides speak().',
      'चार स्तंभ हैं: एनकैप्सुलेशन (डेटा और उस पर काम करने वाले मेथड साथ रखना और बाहर से छिपाना), एब्स्ट्रैक्शन (केवल ज़रूरी चीज़ दिखाना), इनहेरिटेंस (चाइल्ड क्लास पैरेंट क्लास का पुन: उपयोग करती है) और पॉलिमॉर्फिज़्म (एक ही मेथड नाम अलग क्लास के लिए अलग व्यवहार करता है)। जैसे class Dog extends Animal और speak() को ओवरराइड करती है।',
      'चार स्तंभ आहेत: एन्कॅप्सुलेशन (डेटा आणि त्यावर काम करणारे मेथड एकत्र ठेवणे व बाहेरून लपवणे), अॅब्स्ट्रॅक्शन (फक्त महत्त्वाचे दाखवणे), इनहेरिटन्स (चाइल्ड क्लास पॅरेंट क्लासचा पुनर्वापर करते) आणि पॉलिमॉर्फिझम (एकच मेथड नाव वेगवेगळ्या क्लाससाठी वेगळे वागते). उदा. class Dog extends Animal आणि speak() ओव्हरराइड करते.'
    ),
    example: L(
      'class Animal { speak() { return "Some sound"; } }  class Dog extends Animal { speak() { return "Woof"; } } — calling speak() on a Dog returns "Woof", on a Cat returns "Meow": that is polymorphism.',
      'class Animal { speak() { return "Some sound"; } }  class Dog extends Animal { speak() { return "Woof"; } } — Dog पर speak() बुलाने पर "Woof" मिलता है, Cat पर "Meow": यही पॉलिमॉर्फिज़्म है।',
      'class Animal { speak() { return "Some sound"; } }  class Dog extends Animal { speak() { return "Woof"; } } — Dog वर speak() बोलावल्यावर "Woof" मिळते, Cat वर "Meow": हाच पॉलिमॉर्फिझम.'
    ),
    steps: L(
      ['Identify the nouns in the problem — they become classes.', 'Give each class attributes (data) and methods (behaviour).', 'Use inheritance to reuse common behaviour and overriding to specialise it.'],
      ['समस्या की संज्ञाएँ पहचानें — वे क्लास बनेंगी।', 'हर क्लास को एट्रिब्यूट (डेटा) और मेथड (व्यवहार) दें।', 'सामान्य व्यवहार दोहराने के लिए इनहेरिटेंस और उसे विशेष बनाने के लिए ओवरराइडिंग का उपयोग करें।'],
      ['समस्येतील नामे ओळखा — ती क्लास होतात.', 'प्रत्येक क्लासला एट्रिब्यूट (डेटा) आणि मेथड (वर्तन) द्या.', 'सामान्य वर्तन पुन्हा वापरण्यासाठी इनहेरिटन्स आणि त्याला विशेष बनवण्यासाठी ओव्हरराइडिंग वापरा.']
    ),
    hint: L(
      'Think of a class as a recipe and an object as the dish made from it. Which of the four pillars is about hiding internal details? Try to name all four before checking.',
      'क्लास को रेसिपी और ऑब्जेक्ट को उससे बनी डिश समझिए। चार स्तंभों में से कौन-सा आंतरिक विवरण छिपाने से जुड़ा है? जाँचने से पहले चारों के नाम बताने की कोशिश कीजिए।',
      'क्लासला रेसिपी आणि ऑब्जेक्टला त्यातून बनलेला पदार्थ समजा. चार स्तंभांपैकी कोणता आंतरिक तपशील लपवण्याशी संबंधित आहे? तपासण्यापूर्वी चारही नावे सांगण्याचा प्रयत्न करा.'
    ),
    practice: L(
      ['Which OOP principle hides internal data from outside access?', 'What is the difference between method overloading and overriding?'],
      ['कौन-सा OOP सिद्धांत आंतरिक डेटा को बाहरी पहुँच से छिपाता है?', 'मेथड ओवरलोडिंग और ओवरराइडिंग में क्या अंतर है?'],
      ['कोणते OOP तत्त्व आंतरिक डेटा बाहेरील प्रवेशापासून लपवते?', 'मेथड ओव्हरलोडिंग आणि ओव्हरराइडिंगमध्ये काय फरक आहे?']
    ),
  },
  {
    key: 'quadratic-equations',
    title: L('Quadratic Equations', 'द्विघात समीकरणें', 'वर्गसमीकरणे'),
    keywords: ['quadratic', 'quadratic equation', 'roots', 'discriminant', 'parabola', 'द्विघात', 'वर्गसमीकरण'],
    summary: L(
      'A quadratic equation has the form ax² + bx + c = 0 with a ≠ 0. Its solutions (roots) are the x-values where the parabola crosses the x-axis.',
      'द्विघात समीकरण का रूप ax² + bx + c = 0 होता है जहाँ a ≠ 0। इसके हल (मूल) वे x-मान हैं जहाँ परवलय x-अक्ष को काटता है।',
      'वर्गसमीकरणाचे रूप ax² + bx + c = 0 आहे जिथे a ≠ 0. त्याची उत्तरे (मुळे) ती x-मूल्ये आहेत जिथे परवलय x-अक्षला छेदतो.'
    ),
    explain: L(
      'You can solve it by factorising, completing the square, or the quadratic formula x = (−b ± √(b² − 4ac)) / 2a. The discriminant D = b² − 4ac tells how many real roots exist: D > 0 gives two distinct roots, D = 0 gives one repeated root, and D < 0 gives no real roots.',
      'इसे गुणनखंडन, पूर्ण वर्ग बनाकर या द्विघात सूत्र x = (−b ± √(b² − 4ac)) / 2a से हल किया जा सकता है। विविक्तकर D = b² − 4ac बताता है कि कितने वास्तविक मूल हैं: D > 0 दो अलग मूल, D = 0 एक बार-बार आने वाला मूल, D < 0 कोई वास्तविक मूल नहीं।',
      'गुणनखंड पद्धतीने, पूर्ण वर्ग करून किंवा वर्गसमीकरण सूत्र x = (−b ± √(b² − 4ac)) / 2a ने सोडवता येते. विवेचक D = b² − 4ac किती वास्तव मुळे आहेत ते सांगतो: D > 0 दोन वेगळी मुळे, D = 0 एकच पुनरावृत्त मूळ, D < 0 वास्तव मुळे नाहीत.'
    ),
    example: L(
      'Solve x² − 5x + 6 = 0. Factorise: (x − 2)(x − 3) = 0, so x = 2 or x = 3. Using the formula: a = 1, b = −5, c = 6, D = 25 − 24 = 1, x = (5 ± 1)/2 → 3 and 2.',
      'x² − 5x + 6 = 0 हल कीजिए। गुणनखंडन: (x − 2)(x − 3) = 0, इसलिए x = 2 या x = 3। सूत्र से: a = 1, b = −5, c = 6, D = 25 − 24 = 1, x = (5 ± 1)/2 → 3 और 2।',
      'x² − 5x + 6 = 0 सोडवा. गुणनखंड: (x − 2)(x − 3) = 0, म्हणून x = 2 किंवा x = 3. सूत्राने: a = 1, b = −5, c = 6, D = 25 − 24 = 1, x = (5 ± 1)/2 → 3 आणि 2.'
    ),
    steps: L(
      ['Write the equation in standard form ax² + bx + c = 0 and note a, b, c.', 'Compute the discriminant D = b² − 4ac.', 'If D ≥ 0, substitute into x = (−b ± √D) / 2a and simplify both roots.'],
      ['समीकरण को मानक रूप ax² + bx + c = 0 में लिखें और a, b, c नोट करें।', 'विविक्तकर D = b² − 4ac निकालें।', 'यदि D ≥ 0 है, तो x = (−b ± √D) / 2a में रखें और दोनों मूल सरल करें।'],
      ['समीकरण मानक रूपात ax² + bx + c = 0 लिहा आणि a, b, c नोंदवा.', 'विवेचक D = b² − 4ac काढा.', 'D ≥ 0 असल्यास x = (−b ± √D) / 2a मध्ये ठेवा आणि दोन्ही मुळे सोपी करा.']
    ),
    hint: L(
      'Before using the formula, try factorising: which two numbers multiply to c and add to b? For x² − 5x + 6, think of two numbers with product 6 and sum 5.',
      'सूत्र लगाने से पहले गुणनखंडन की कोशिश कीजिए: कौन-सी दो संख्याएँ c का गुणनफल और b का योग देती हैं? x² − 5x + 6 के लिए ऐसी दो संख्याएँ सोचिए जिनका गुणनफल 6 और योग 5 हो।',
      'सूत्र वापरण्यापूर्वी गुणनखंड करून पाहा: कोणत्या दोन संख्यांचा गुणाकार c आणि बेरीज b येते? x² − 5x + 6 साठी गुणाकार 6 आणि बेरीज 5 असलेल्या दोन संख्या विचारात घ्या.'
    ),
    practice: L(
      ['What is the discriminant of x² + 2x + 5 = 0 and how many real roots does it have?', 'Solve 2x² + 3x + 1 = 0 using the quadratic formula.'],
      ['x² + 2x + 5 = 0 का विविक्तकर क्या है और इसके कितने वास्तविक मूल हैं?', 'द्विघात सूत्र से 2x² + 3x + 1 = 0 हल कीजिए।'],
      ['x² + 2x + 5 = 0 चा विवेचक काय आहे आणि त्याला किती वास्तव मुळे आहेत?', 'वर्गसमीकरण सूत्राने 2x² + 3x + 1 = 0 सोडवा.']
    ),
  },
  {
    key: 'derivatives',
    title: L('Derivatives', 'अवकलज (डेरिवेटिव)', 'अवकलज (डेरिव्हेटिव्ह)'),
    keywords: ['derivative', 'derivatives', 'differentiation', 'differentiate', 'calculus', 'rate of change', 'power rule', 'अवकलज', 'डेरिवेटिव'],
    summary: L(
      'The derivative measures how fast a function is changing at a particular point. On a graph it is the slope of the tangent line.',
      'अवकलज बताता है कि किसी बिंदु पर फ़ंक्शन कितनी तेज़ी से बदल रहा है। ग्राफ़ पर यह स्पर्श रेखा की प्रवणता (स्लोप) है।',
      'अवकलज हे सांगते की एका बिंदूवर फंक्शन किती वेगाने बदलत आहे. आलेखावर तो स्पर्शिकेचा उतार (स्लोप) असतो.'
    ),
    explain: L(
      'The formal definition is f′(x) = lim(h→0) [f(x+h) − f(x)] / h. In practice the power rule does most of the work: d/dx (xⁿ) = n·xⁿ⁻¹. The derivative of a constant is 0, and the derivative of a sum is the sum of the derivatives: d/dx (3x² + 4x) = 6x + 4.',
      'औपचारिक परिभाषा है f′(x) = lim(h→0) [f(x+h) − f(x)] / h। व्यवहार में पावर रूल से अधिकांश काम हो जाता है: d/dx (xⁿ) = n·xⁿ⁻¹। स्थिरांक का अवकलज 0 है और योग का अवकलज अवकलजों का योग है: d/dx (3x² + 4x) = 6x + 4।',
      'औपचारिक व्याख्या f′(x) = lim(h→0) [f(x+h) − f(x)] / h आहे. प्रत्यक्षात पॉवर रूलने बहुतेक काम होते: d/dx (xⁿ) = n·xⁿ⁻¹. स्थिरांकाचे अवकलज 0 असते आणि बेरजेचे अवकलज अवकलजांच्या बेरजेइतके असते: d/dx (3x² + 4x) = 6x + 4.'
    ),
    example: L(
      'For f(x) = x³, the power rule gives f′(x) = 3x². At x = 2 the slope is 12 — the graph of y = x³ rises steeply there.',
      'f(x) = x³ के लिए पावर रूल से f′(x) = 3x²। x = 2 पर स्लोप 12 है — वहाँ y = x³ का ग्राफ़ तेज़ी से ऊपर जाता है।',
      'f(x) = x³ साठी पॉवर रूलने f′(x) = 3x². x = 2 वर उतार 12 आहे — तिथे y = x³ चा आलेख वेगाने वर जातो.'
    ),
    steps: L(
      ['Identify each term of the function.', 'Multiply the coefficient by the power and reduce the power by 1.', 'Keep constants as 0 and add the results together.'],
      ['फ़ंक्शन के प्रत्येक पद को पहचानें।', 'गुणांक को घात से गुणा करें और घात को 1 कम करें।', 'स्थिरांक को 0 रखें और परिणाम जोड़ें।'],
      ['फंक्शनचे प्रत्येक पद ओळखा.', 'सहगुणकाला घाताने गुणा आणि घात 1 ने कमी करा.', 'स्थिरांक 0 ठेवा आणि निकाल बेरीज करा.']
    ),
    hint: L(
      'Use the power rule one term at a time: bring the exponent to the front and reduce the exponent by one. What do you get for x³ and for 4x?',
      'पावर रूल एक-एक पद पर लगाइए: घात को आगे लाइए और घात एक कम कीजिए। x³ और 4x के लिए आपको क्या मिलता है?',
      'पॉवर रूल एका वेळी एका पदावर वापरा: घात पुढे आणा आणि घात एकाने कमी करा. x³ आणि 4x साठी तुम्हाला काय मिळते?'
    ),
    practice: L(
      ['What is the derivative of x⁴?', 'Find f′(x) for f(x) = 5x² + 2x − 7.'],
      ['x⁴ का अवकलज क्या है?', 'f(x) = 5x² + 2x − 7 के लिए f′(x) निकालिए।'],
      ['x⁴ चे अवकलज काय आहे?', 'f(x) = 5x² + 2x − 7 साठी f′(x) काढा.']
    ),
  },
  {
    key: 'newton-laws',
    title: L("Newton's Laws of Motion", 'न्यूटन के गति नियम', 'न्यूटनचे गतिनियम'),
    keywords: ['newton', "newton's laws", 'laws of motion', 'inertia', 'force', 'f = ma', 'third law', 'न्यूटन', 'गति नियम', 'गतिनियम'],
    summary: L(
      "Newton's three laws describe how forces change motion: an object keeps its state unless a net force acts, force equals mass times acceleration (F = ma), and every action has an equal and opposite reaction.",
      'न्यूटन के तीन नियम बताते हैं कि बल गति को कैसे बदलता है: बिना कुल बल के वस्तु अपनी अवस्था बनाए रखती है, बल = द्रव्यमान × त्वरण (F = ma), और हर क्रिया की बराबर व विपरीत प्रतिक्रिया होती है।',
      'न्यूटनचे तीन नियम बल गती कशी बदलतो ते सांगतात: निव्वळ बल नसेल तर वस्तू आपली अवस्था राखते, बल = वस्तुमान × त्वरण (F = ma), आणि प्रत्येक क्रियेला समान व विरुद्ध प्रतिक्रिया असते.'
    ),
    explain: L(
      'First law (inertia): a body stays at rest or in uniform motion unless external net force acts. Second law: net force equals mass times acceleration, F = ma. Third law: forces act in equal and opposite pairs on two different bodies. Remember that action and reaction act on different objects, so they never cancel each other.',
      'पहला नियम (जड़त्व): वस्तु तब तक विराम या एकसमान गति में रहती है जब तक बाहरी कुल बल कार्य न करे। दूसरा नियम: कुल बल = द्रव्यमान × त्वरण, F = ma। तीसरा नियम: बल बराबर और विपरीत जोड़े में दो अलग वस्तुओं पर लगते हैं। याद रखें, क्रिया और प्रतिक्रिया अलग वस्तुओं पर होती हैं, इसलिए वे कभी एक-दूसरे को नहीं काटतीं।',
      'पहिला नियम (जडत्व): बाह्य निव्वळ बल कार्यरत नसेल तर वस्तू विरामावस्थेत किंवा एकसमान गतीत राहते. दुसरा नियम: निव्वळ बल = वस्तुमान × त्वरण, F = ma. तिसरा नियम: बल समान व विरुद्ध जोड्यांमध्ये दोन वेगळ्या वस्तूंवर कार्यरत असतात. लक्षात ठेवा, क्रिया आणि प्रतिक्रिया वेगळ्या वस्तूंवर असतात, म्हणून ते कधीही एकमेकांना रद्द करत नाहीत.'
    ),
    example: L(
      'A 5 kg box is pushed with 20 N on a frictionless floor: a = F/m = 20/5 = 4 m/s². A passenger lurches forward when a bus stops suddenly because of inertia (first law).',
      '5 kg का डिब्बा बिना घर्षण वाले फ़र्श पर 20 N से धकेला गया: a = F/m = 20/5 = 4 m/s²। बस अचानक रुकने पर यात्री आगे झुकता है — यह जड़त्व (पहला नियम) है।',
      '5 kg चा डबा घर्षण नसलेल्या जमिनीवर 20 N ने ढकलला: a = F/m = 20/5 = 4 m/s². बस अचानक थांबल्यावर प्रवासी पुढे होतो — हे जडत्व (पहिला नियम) आहे.'
    ),
    steps: L(
      ['Draw a free-body diagram and mark all forces on the object.', 'Choose the direction of motion as positive and find the net force.', 'Apply F = ma to find acceleration, then use it for the required question.'],
      ['फ़्री-बॉडी डायग्राम बनाएँ और वस्तु पर सभी बल दिखाएँ।', 'गति की दिशा को धनात्मक मानें और कुल बल निकालें।', 'त्वरण के लिए F = ma लगाएँ और फिर आवश्यक प्रश्न हल करें।'],
      ['फ्री-बॉडी आकृती काढा आणि वस्तूवरील सर्व बले दाखवा.', 'गतीची दिशा धन मानून निव्वळ बल काढा.', 'त्वरणासाठी F = ma वापरा आणि मग आवश्यक प्रश्न सोडवा.']
    ),
    hint: L(
      'Start by asking which law applies. If the question gives force and mass and asks for acceleration, which equation connects them? Sketch the forces before calculating.',
      'पहले पूछिए कौन-सा नियम लागू होता है। यदि प्रश्न बल और द्रव्यमान देकर त्वरण पूछता है, तो कौन-सा समीकरण उन्हें जोड़ता है? गणना से पहले बलों का चित्र बनाइए।',
      'आधी विचार करा कोणता नियम लागू होतो. प्रश्न बल आणि वस्तुमान देऊन त्वरण विचारत असेल, तर त्यांना जोडणारे समीकरण कोणते? गणनेपूर्वी बलांची आकृती काढा.'
    ),
    practice: L(
      ['A net force of 12 N acts on a 4 kg object. What is its acceleration?', 'Why do action and reaction forces never cancel each other?'],
      ['4 kg की वस्तु पर 12 N का कुल बल लगता है। उसका त्वरण क्या है?', 'क्रिया और प्रतिक्रिया बल एक-दूसरे को क्यों नहीं काटते?'],
      ['4 kg वस्तूवर 12 N निव्वळ बल कार्यरत आहे. तिचे त्वरण काय?', 'क्रिया आणि प्रतिक्रिया बल एकमेकांना का रद्द करत नाहीत?']
    ),
  },
];

/** Suggested starter questions shown in the tutor UI (per language). */
export const SUGGESTED_QUESTIONS = {
  en: [
    'Explain machine learning',
    'What is photosynthesis? Give an example',
    'Give me a hint for quadratic equations',
    'Practice questions on linked lists',
  ],
  hi: ['मशीन लर्निंग समझाइए', 'प्रकाश संश्लेषण क्या है? उदाहरण दीजिए', 'द्विघात समीकरण के लिए संकेत दीजिए', 'लिंक्ड लिस्ट पर अभ्यास प्रश्न'],
  mr: ['मशीन लर्निंग समजावून सांगा', 'प्रकाशसंश्लेषण काय आहे? उदाहरण द्या', 'वर्गसमीकरणासाठी संकेत द्या', 'लिंक्ड लिस्टवर अभ्यास प्रश्न'],
};

/** UI micro-copy for the tutor in each language. */
export const TUTOR_UI = {
  en: {
    greeting:
      "Hello! I'm the EduSaathi AI tutor. Ask me to explain a topic, show steps, give an example, summarise, or create practice questions — I can also give hints first so you think it through yourself.",
    hintIntro: 'Try this hint first, then say "show me the steps" when you want the full solution:',
    fallback:
      "I don't have a prepared note on that in the demo tutor yet. Try one of the topics below, or ask a teacher — and if an AI API key is configured on the server I can answer many more questions.",
    noTopicForFollowup:
      'Please tell me the topic first — for example "Explain machine learning" — and then ask for an example, steps, a summary or practice questions.',
    suggestions: {
      example: 'Give an example',
      steps: 'Show me the steps',
      hint: 'Give me a hint',
      summary: 'Summarise this topic',
      practice: 'Practice questions',
    },
    levelNote: 'Explanation depth: {level}.',
  },
  hi: {
    greeting:
      'नमस्ते! मैं EduSaathi AI ट्यूटर हूँ। मुझसे किसी विषय को समझाने, चरण दिखाने, उदाहरण देने, सारांश या अभ्यास प्रश्न बनाने के लिए कहिए — मैं पहले संकेत भी दे सकता हूँ ताकि आप स्वयं सोचें।',
    hintIntro: 'पहले यह संकेत आज़माइए, पूरा हल चाहिए तो "चरण दिखाइए" लिखिए:',
    fallback:
      'डेमो ट्यूटर में इस विषय का तैयार नोट अभी नहीं है। नीचे दिए विषयों में से चुनिए, या शिक्षक से पूछिए — सर्वर पर AI API key होने पर मैं अधिक प्रश्नों के उत्तर दे सकता हूँ।',
    noTopicForFollowup:
      'कृपया पहले विषय बताइए — जैसे "मशीन लर्निंग समझाइए" — और फिर उदाहरण, चरण, सारांश या अभ्यास प्रश्न माँगिए।',
    suggestions: {
      example: 'उदाहरण दीजिए',
      steps: 'चरण दिखाइए',
      hint: 'संकेत दीजिए',
      summary: 'इसका सारांश दीजिए',
      practice: 'अभ्यास प्रश्न',
    },
    levelNote: 'व्याख्या का स्तर: {level}।',
  },
  mr: {
    greeting:
      'नमस्कार! मी EduSaathi AI ट्यूटर आहे. विषय समजावून सांगायला, पाऊले दाखवायला, उदाहरण देण्यास, सारांश किंवा अभ्यास प्रश्न तयार करण्यास सांगा — मी आधी संकेतही देईन जेणेकरून तुम्ही स्वतः विचार कराल.',
    hintIntro: 'आधी हा संकेत वापरून पाहा, पूर्ण उकल हवी असेल तर "पाऊले दाखवा" असे लिहा:',
    fallback:
      'डेमो ट्यूटरमध्ये या विषयाची तयार नोंद अजून नाही. खालील विषयांपैकी एक निवडा किंवा शिक्षकांना विचारा — सर्व्हरवर AI API key असेल तर मी अधिक प्रश्नांची उत्तरे देऊ शकतो.',
    noTopicForFollowup:
      'कृपया आधी विषय सांगा — उदा. "मशीन लर्निंग समजावून सांगा" — आणि मग उदाहरण, पाऊले, सारांश किंवा अभ्यास प्रश्न मागा.',
    suggestions: {
      example: 'उदाहरण द्या',
      steps: 'पाऊले दाखवा',
      hint: 'संकेत द्या',
      summary: 'याचा सारांश द्या',
      practice: 'अभ्यास प्रश्न',
    },
    levelNote: 'स्पष्टीकरणाची पातळी: {level}.',
  },
};
