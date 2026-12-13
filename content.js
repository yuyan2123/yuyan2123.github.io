// 個人資料，作品順序與中英文文案。各頁共用，無須另行編譯。
const profile = {
  name: "YanHeng",
  greeting: "Hi, I’m YanHeng.",
  signature: "assets/signature.svg",
  portrait: "assets/graduation.webp",
  studio: "assets/harbor.webp",
  email: "yanheng0803@gmail.com",
  socials: [
    ["GitHub", "https://github.com/yuyan2123"],
    ["LinkedIn", "https://www.linkedin.com/in/yuyan2123/"]
  ],
  music: [
    ["Clouds", "李浩瑋 Howard Lee", "4tib3tkIn1FN3WQw2RMdAi"],
    ["So Far Away (Acoustic)", "Adam Christopher", "2sYFi9xVSZ56WHKSY2fN1K"],
    ["Keep You Mine (Acoustic)", "NOTD, shy martin", "0Rp4jmwBigtBymrPsMCt3G"]
  ],
  zh: {
    role: "電腦視覺與邊緣 AI 工程師",
    intro: "我在高雄做電腦視覺與邊緣 AI。",
    focus: "用影像分析動作，也辨識料卷上的標籤。",
    bio: "我寫程式的起點，是高中時用 Visual Basic 做的幾個小遊戲。大一為了選到想修的課，花了一天寫了個工具。後來同學也想用，我就一路改到了研究所。",
    hobby: "這幾年，我把更多時間花在電腦視覺上。我到工廠測試產線上的辨識系統，也和神經內科醫師一起研究，怎麼用一般攝影機評估巴金森氏症患者的動作。",
    harbor: "從海面望向高雄港，渡輪駛過高雄 85 大樓前方。",
    research: "碩士研究", thesis: "用攝影機評估巴金森氏症患者的動作",
    thesisBody: "我和高雄醫學大學附設醫院的神經內科醫師合作，分析一般攝影機拍下的動作，再把系統的評估結果和醫師的評分做比較。在這次研究中，兩者的結果相近。",
    aim: "我希望未來患者和家屬在家裡就能用手機或平板記錄動作，讓居家評估更方便。",
    education: "學歷與經歷",
    history: [
      ["2024–2026", "國立高雄科技大學 · 資訊管理碩士", "這兩年我參與了四項產學合作計畫。其中兩項由我獨立為製造業者開發，另外也和工研院、國立高雄大學的團隊一起做了智慧服務機台。"],
      ["2020–2024", "國立高雄科技大學 · 資訊管理學士", "從替自己寫選課程式，到把工具交給同學用，我開始在意別人打開程式時，能不能一眼看懂下一步要做什麼。"],
      ["2017–2020", "國立臺南高商 · 資料處理科", "2019 年參加全國高級中等學校商業類學生技藝競賽，在文書處理職種獲得金手獎，全國第 8 名。"]
    ],
    methods: "開發方式與工具",
    practice: "我從 2017 年開始寫程式。接到需求時，會先問清楚現場怎麼做，再試最簡單可行的解法。辨識出錯時，我會回頭逐一看判錯的畫面。寫程式時也盡量讓接手的人看得懂，畢竟那個人很可能是幾個月後的我。",
    toolsList: [
      ["影像與語言", "Python、OpenCV、物件偵測、OCR、視覺語言模型（VLM）、大型語言模型（LLM）"],
      ["邊緣運算與自動化", "Jetson Orin Nano、Linux、Selenium、Playwright、網頁爬蟲"],
      ["介面與網頁", "Tkinter、JavaScript、HTML、CSS、響應式設計、Git"]
    ],
    life: "寫程式以外", downtime: "我喜歡喝咖啡、打桌球、玩德州撲克，也喜歡騎機車出去走走。", playlist: "最近常聽的三首歌",
    invitation: "聊聊合作吧。", contactNote: "歡迎工作邀約，也歡迎來信聊聊我的專案。", sources: "影像來源"
  },
  en: {
    role: "Computer Vision & Edge AI Engineer",
    intro: "I’m a computer vision engineer in Kaohsiung.",
    focus: "I use edge AI to track motion and read reel labels.",
    bio: "I started coding in high school, making little games in Visual Basic. In my first year of college, I spent a day writing a tool to get into a class I wanted. My classmates asked for a copy, so I kept working on it through grad school.",
    hobby: "These days I work with cameras. I’ve tested vision systems on the factory floor and worked with neurologists to study how people with Parkinson’s disease move.",
    harbor: "A ferry crossing Kaohsiung Harbor in front of 85 Sky Tower, Taiwan.",
    research: "Master’s research", thesis: "Assessing movement in Parkinson’s disease",
    thesisBody: "I worked with neurologists at Kaohsiung Medical University Hospital to analyze movement recorded with an ordinary camera. In our study, the assessments closely matched the physicians’ scores.",
    aim: "My hope is that patients and their families will one day be able to record movements with a phone or tablet for assessments at home.",
    education: "Education and experience",
    history: [
      ["2024–2026", "M.S. in Information Management · National Kaohsiung University of Science and Technology", "I worked on four industry collaborations, including two systems I built independently for a manufacturer and a kiosk I developed with ITRI and National University of Kaohsiung."],
      ["2020–2024", "B.S. in Information Management · National Kaohsiung University of Science and Technology", "I built a course registration tool for myself. Once my classmates started using it, I paid more attention to what someone opening it for the first time would see."],
      ["2017–2020", "Data Processing · Tainan Commercial Senior High School", "In 2019, I placed eighth nationwide in word processing at Taiwan’s National High School Commercial Skills Competition, earning a Gold Hand Award."]
    ],
    methods: "How I work", practice: "I’ve been writing code since 2017. I like to see how people do a task before trying the simplest solution I can think of. When a model makes mistakes, I go back to the actual frames it missed. I write for the next person reading my code, often myself a few months later.",
    toolsList: [
      ["Vision and language", "Python, OpenCV, object detection, OCR, vision-language models (VLMs), large language models (LLMs)"],
      ["Edge and automation", "Jetson Orin Nano, Linux, Selenium, Playwright, web scraping"],
      ["Interface and web", "Tkinter, JavaScript, HTML, CSS, responsive design, Git"]
    ],
    life: "Away from the keyboard", downtime: "I like coffee, table tennis, Texas hold’em and taking my motorbike out for a ride.", playlist: "Three songs on repeat",
    invitation: "Let’s talk.", contactNote: "I’m open to work. Feel free to ask about any of my projects.", sources: "Image credits"
  }
};

const projects = [
  {
    slug: "itri-smart-kiosk", year: "2025", image: "assets/kiosk-order.webp",
    tools: "Python, VLM, LLM, Jetson Orin Nano",
    zh: {
      name: "智慧服務機台", type: "語音互動與電腦視覺", role: "顧客偵測、語音模型與模組串接",
      alt: "餐廳櫃檯前的兩台白色自助點餐機，直式螢幕上方設有攝影機，下方是掃碼器和刷卡機。",
      coverNote: "餐廳自助點餐區示意",
      story: "對不熟悉觸控螢幕的長輩來說，在好幾層選單裡找答案並不容易。我和工研院、國立高雄大學的團隊一起做了這台互動式智慧服務機台，走近就能開口問。"
    },
    en: {
      name: "Smart Kiosk", type: "Voice and vision", role: "Visitor detection, speech models and integration",
      alt: "Two white ordering kiosks by the restaurant counter, each with a camera above the menu and payment devices below.",
      coverNote: "Illustration of a restaurant ordering area",
      story: "For some older visitors, a simple question means navigating several touchscreen menus. With ITRI and National University of Kaohsiung, I helped build a kiosk people could walk up to and talk to."
    },
    sections: [
      {
        split: true, image: "assets/mic.webp", width: 1536, height: 1024,
        zh: {
          title: "什麼時候該開始聽？",
          body: "如果不用先按螢幕，機台怎麼知道有人準備點餐了？\n\n我用螢幕上方的攝影機偵測靠近的顧客。有人走到機台前，系統就會啟動語音互動。在這個為期約一年的計畫裡，我也負責語音模型和模組間的通訊，讓使用者能直接開口問。",
          caption: "顧客站在機台前，直接開口詢問餐點。"
        },
        en: {
          title: "When should it listen?",
          body: "If customers can start ordering without tapping the screen, how does the kiosk know when to listen?\n\nI used the camera above the screen to detect approaching customers and wake up the voice interface. Over the course of a year, I also worked on speech models and connected the modules so the kiosk could take a question and answer it aloud.",
          caption: "A customer asks about the menu without touching the screen."
        }
      },
      {
        feature: true, demo: "voice",
        zh: {
          title: "用熟悉的語言開口。",
          body: "機台聽得懂中文、英文、日文和韓文，也會參考鏡頭裡的人物特徵，提供合適的建議，再用語音回答。切換語言，看看同一個問題怎麼問。"
        },
        en: {
          title: "One question, four languages.",
          body: "The kiosk can take questions in Mandarin, English, Japanese and Korean. It uses visual cues to tailor suggestions and replies aloud. Pick a language to see an example."
        }
      }
    ]
  },
  {
    slug: "smart-sop", year: "2025", image: "assets/workshop.webp", tools: "Python, Computer Vision, Jetson Orin Nano",
    zh: {
      name: "智慧 SOP 監控系統", type: "智慧製造與邊緣運算", role: "獨立開發、現場測試",
      alt: "作業員用電動起子鎖緊電路板上的螺絲，上方的攝影機朝向組裝區。",
      coverNote: "攝影機監看組裝步驟的情境示意",
      story: "在產線上，少做一道工序，可能要等到後面才發現整件產品得重做。我為製造業者開發了一套系統，用一支攝影機在作業當下提醒操作人員。"
    },
    en: {
      name: "Smart SOP Monitor", type: "Edge computing", role: "Solo development and on-site testing",
      alt: "An overhead camera observes an operator fastening a circuit board with an electric screwdriver.",
      coverNote: "Illustration of a camera-monitored assembly station",
      story: "A missed step on the line can mean redoing a whole assembly. I built a system for a manufacturing partner that uses one camera to flag problems while the operator is still at the workstation."
    },
    sections: [
      {
        split: true, image: "assets/board.webp", width: 1829, height: 1029,
        zh: {
          title: "在工作站就能判斷。",
          body: "我把影像辨識放在工作站旁的 Jetson Orin Nano 上執行。攝影機拍到動作後，系統會在現場比對事先設定好的標準作業程序，不需要把畫面傳到雲端。\n\n從流程設定、步驟追蹤到作業員用的操作介面，都由我獨立開發。幾次到現場測試、調整後，業者就能在產線上使用這套系統。", caption: "NVIDIA Jetson Orin Nano 開發套件"
        },
        en: {
          title: "Right at the workstation.",
          body: "A Jetson Orin Nano at the workstation compares what the camera sees with the standard operating procedure. The footage stays on site and the system works without a cloud connection.\n\nI built the procedure editor, step tracking and operator interface. After several rounds of on-site testing and refinement, the partner could run the system on the line.", caption: "NVIDIA Jetson Orin Nano Developer Kit"
        }
      },
      {
        feature: true, demo: "steps",
        zh: {title: "哪一步出了差錯？", body: "以組裝電路板為例，作業員要先放入零件、鎖緊螺絲，最後再檢查。切換下方情境，看看系統如何標示漏做或順序錯誤的步驟。"},
        en: {title: "Which step went wrong?", body: "In this example, the operator places a circuit board, fastens it and inspects the assembly. Switch scenarios to compare a missed step with an out-of-order action."}
      }
    ]
  },
  {
    slug: "label-inspection", year: "2024", image: "assets/reel.webp", tools: "Python, Computer Vision, Barcode, OCR",
    zh: {
      name: "產品標籤辨識系統", type: "料卷條碼與文字辨識", role: "獨立開發、現場測試",
      alt: "藍色電子零件料卷，卷盤上貼有料號和條碼標籤。",
      coverNote: "電子零件料卷 · 3D 示意圖",
      story: "同一條產線上的電子零件料卷，有的貼著條碼，有的只印了幾行字。我為製造業者開發了一套辨識系統，從不同格式的料卷標籤中讀出指定欄位，再把資料送回產線系統。"
    },
    en: {
      name: "Label Inspection", type: "Reel barcodes and OCR", role: "Solo development and on-site testing",
      alt: "A blue component reel with a barcode and part number on its face.",
      coverNote: "Electronic component reel · 3D render",
      story: "On a production line, electronic components arrive on reels. The labels vary in position and format, and some contain only text. I built a system that reads the requested field from each reel and returns it to the manufacturer’s production system."
    },
    sections: [
      {
        split: true, image: "assets/reel-label.webp", width: 1440, height: 960,
        zh: {
          title: "先在卷盤上找到標籤。",
          body: "把料卷換個角度放，條碼就可能離開固定式掃描器的讀取範圍。我讓攝影機拍下整個卷盤，從畫面中找到標籤，再辨識上面的條碼或文字。\n\n從標籤定位、條碼解碼、文字辨識到現場人員用的操作介面，都由我獨立開發。每次到產線測試，我會再檢查哪些料卷沒讀到，回頭調整辨識方式。", caption: "料卷標籤上的料號、條碼、批號和數量。3D 示意圖。"
        },
        en: {
          title: "Finding the label on the reel.",
          body: "Turn the same reel and the barcode can move out of a fixed scanner’s field of view. I used a camera to capture the entire reel, locate the label, then read the barcode or text.\n\nI built the label detection, barcode decoding, text recognition and operator interface. After each round of tests on the line, I reviewed the reels the system missed and adjusted how it read them.", caption: "Part number, barcode, lot and quantity on a reel label. 3D render."
        }
      },
      {
        feature: true, demo: "read",
        zh: {title: "同一個料號，兩種讀法。", body: "以讀取料號為例。料卷上有條碼，就直接解碼。如果標籤只有文字，系統會先用 OCR 讀出文字，再從 P/N 欄位擷取料號。"},
        en: {title: "Two ways to read a part number.", body: "The system can decode the part number from a barcode on the reel. For a text-only label, it uses OCR to read the print and extracts the P/N field."}
      }
    ]
  },
  {
    slug: "course-grabber", year: "2020–2026", image: "assets/course-selection.webp", tools: "Python, Selenium, Playwright",
    zh: {
      name: "自動選課工具", type: "個人專案與網頁自動化", role: "獨立開發與維護",
      alt: "學生在電腦前查看加選畫面，表格列出各門課程和黃色的加選按鈕。",
      coverNote: "選課情境示意",
      story: "大一那年，我想修的課一開放就額滿。等人退選的時候，我一直坐在電腦前按重新整理。那天我花了一整天，把這件事寫成了程式。"
    },
    en: {
      name: "Course Grabber", type: "Web automation", role: "Solo development and maintenance",
      alt: "A student viewing the Additional Course Selection screen with a table of courses and yellow Add buttons.",
      coverNote: "Illustration of course registration",
      story: "In my first year of college, a class I wanted filled up as soon as registration opened. I sat at my computer refreshing the page, waiting for someone to drop it. That day, I wrote a script to do it for me."
    },
    sections: [
      {
        split: true, image: "assets/laptop.webp", width: 1600, height: 1133,
        zh: {
          title: "後來，同學也想用。",
          body: "自己用的程式，跑起來就好。交給同學之後，我才發現，他們會想知道程式現在在等名額，還是已經送出選課了。\n\n我重新整理介面，加上執行紀錄，最後把程式打包，讓沒寫過程式的人也能點一下就開啟。學校每隔一兩個學期就會改版，我也得跟著調整。這至今還是我最喜歡的專案之一。", caption: "筆電情境照"
        },
        en: {
          title: "Then my classmates asked for it.",
          body: "When I was the only user, I knew what the script was doing. My classmates needed to see whether it was waiting for a seat or had already sent a request.\n\nI reworked the interface, added a log and packaged everything so anyone could launch it with a click. The university changed its site every semester or two, and I kept adapting the tool. It’s still one of my favorite projects.", caption: "Laptop, for illustration."
        }
      },
      {
        feature: true, demo: "course",
        zh: {title: "從等名額，到加選成功。", body: "先指定想修的課。選課開放後，一有名額，工具就會送出申請。切換下方的時間點，看看執行紀錄如何顯示學校回傳的加選結果。"},
        en: {title: "From a full class to a seat.", body: "Choose a course in advance. When registration opens and a seat becomes available, the tool submits the request. Step through the log to see when the school confirms enrollment."}
      }
    ]
  }
];
