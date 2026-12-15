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
    ["沒空想你", "Sabrina 胡恂舞", "0IDjJ9R8fuw1xJkczkH1eN"],
    ["Rain Drops", "Mad Clown, Chodan", "0mJ95hBlmJ7FOdPDTBs7RD"],
    ["Stray Nights", "Tom Frane", "1VoafxoEcG9zOqpxkapHGz"]
  ],
  zh: {
    role: "電腦視覺與邊緣 AI 工程師",
    intro: "研究領域涵蓋電腦視覺與邊緣 AI。",
    focus: "用影像分析動作，也參與智慧製造專案。",
    bio: "我寫程式的起點，是高中時用 Visual Basic 做的幾個小遊戲。大一為了選到想修的課，花了一天寫了個工具。後來同學也想用，我就一路改到了研究所。",
    hobby: "這幾年，我把更多時間花在電腦視覺上。我替合作廠商開發產線上的辨識系統，也和神經內科醫師一起研究，怎麼用一般攝影機評估巴金森氏症患者的動作。",
    harbor: "從海面望向高雄港，渡輪駛過高雄 85 大樓前方。",
    research: "碩士研究", thesis: "基於機器學習之巴金森氏症下肢動作自動評分系統",
    thesisBody: "與高雄醫學大學附設醫院神經內科醫師合作，利用一般攝影機分析人體動作，並將系統評估結果與醫師評分進行比較。研究結果顯示，兩者具有一定程度的一致性，展現 AI 輔助臨床評估的應用潛力。",
    aim: "我希望未來患者和家屬在家裡就能用手機或平板記錄動作，讓居家評估更方便。",
    education: "學歷與經歷",
    history: [
      ["2024–2026", "國立高雄科技大學 · 資訊管理碩士", "這兩年我參與了四項產學合作計畫。其中兩項由我獨立為合作廠商開發，另外也和工研院、國立高雄大學的團隊一起做了智慧服務機台。"],
      ["2020–2024", "國立高雄科技大學 · 資訊管理學士", "從替自己寫選課程式，到把工具交給同學用，我開始在意別人打開程式時，能不能一眼看懂下一步要做什麼。"],
      ["2017–2020", "國立臺南高商 · 資料處理科", "2019 年參加全國高級中等學校商業類學生技藝競賽，在文書處理職種獲得金手獎，全國第 8 名。"]
    ],
    methods: "開發方式與工具",
    practice: "",
    toolsList: [
      ["影像與語言", "Python、OpenCV、物件偵測、OCR、視覺語言模型（VLM）、大型語言模型（LLM）"],
      ["邊緣運算與自動化", "Jetson Orin Nano、Linux、Selenium、Playwright、網頁爬蟲"],
      ["介面與網頁", "Tkinter、JavaScript、HTML、CSS、響應式設計、Git"]
    ],
    life: "工作之餘", downtime: "我喜歡喝咖啡、打桌球、玩德州撲克，也喜歡騎機車出去走走。", playlist: "最近常聽的三首歌",
    invitation: "聊聊合作吧。", contactNote: "歡迎工作邀約，也歡迎來信聊聊我的專案。", sources: "影像來源"
  },
  en: {
    role: "Computer Vision & Edge AI Engineer",
    intro: "My research focuses on computer vision and edge AI.",
    focus: "I work on video-based motion analysis and smart manufacturing.",
    bio: "I started coding in high school, making little games in Visual Basic. In my first year of college, I spent a day writing a tool to get into a class I wanted. My classmates asked for a copy, so I kept working on it through grad school.",
    hobby: "Over the past few years, I’ve focused more on computer vision. I’ve built vision systems for industry partners to use on their production lines. I’ve also worked with neurologists to see how they could use an ordinary camera to assess movement in people with Parkinson’s disease.",
    harbor: "A ferry crossing Kaohsiung Harbor in front of 85 Sky Tower, Taiwan.",
    research: "Master’s research", thesis: "A machine learning system for automated scoring of lower limb movements in Parkinson’s disease",
    thesisBody: "I worked with neurologists at Kaohsiung Medical University Hospital to analyze patients’ leg movements using video from a standard camera. We compared the system’s scores with the neurologists’ ratings. The two showed some agreement, suggesting that AI could help clinicians assess movement.",
    aim: "My hope is that patients and their families will one day be able to record movements with a phone or tablet for assessments at home.",
    education: "Education and experience",
    history: [
      ["2024–2026", "M.S. in Information Management · National Kaohsiung University of Science and Technology", "During my two years in grad school, I worked on four projects with industry partners. I developed two of the systems on my own. I also helped build a smart kiosk with teams from the Industrial Technology Research Institute (ITRI) and National University of Kaohsiung."],
      ["2020–2024", "B.S. in Information Management · National Kaohsiung University of Science and Technology", "I built a course registration tool for myself. Once my classmates started using it, I paid more attention to what someone opening it for the first time would see."],
      ["2017–2020", "Data Processing · Tainan Commercial Senior High School", "In 2019, I placed eighth nationwide in word processing at Taiwan’s National High School Commercial Skills Competition, earning a Gold Hand Award."]
    ],
    methods: "Tools and technologies", practice: "",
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
      name: "智慧服務機台", type: "LLM、語音與電腦視覺", role: "顧客偵測、語音輸入輸出模型與模組串接",
      alt: "餐廳櫃檯前的兩台白色自助點餐機，直式螢幕上方設有攝影機，下方是掃碼器和刷卡機。",
      coverNote: "餐廳自助點餐區示意",
      story: "對不熟悉觸控螢幕的長輩來說，在好幾層選單裡找答案並不容易。我和工研院、國立高雄大學的團隊一起做了這台互動式智慧服務機台，走近就能開口點餐。"
    },
    en: {
      name: "Smart Kiosk", type: "LLMs, speech & computer vision", role: "Customer detection, speech recognition and synthesis, and system integration",
      alt: "Two white ordering kiosks by the restaurant counter, each with a camera above the menu and payment devices below.",
      coverNote: "Illustration of a restaurant ordering area",
      story: "For older customers who aren’t used to touchscreens, it can be hard to find what they want when it’s buried several menus deep. I worked with teams from ITRI and National University of Kaohsiung to build a kiosk where customers can walk up and say what they’d like to order."
    },
    sections: [
      {
        split: true, image: "assets/mic.webp", width: 1536, height: 1024,
        zh: {
          title: "什麼時候該開始服務顧客？",
          body: "如果不用先按螢幕，機台怎麼知道有人準備點餐了？\n\n我用螢幕上方的攝影機偵測靠近的顧客。有人走到機台前，系統就會啟動語音互動。在這個為期約一年的計畫裡，我負責語音模型和模組間的通訊，讓使用者能直接開口點餐，如同店員服務客人。",
          caption: "顧客站在機台前，直接開口選擇餐點。"
        },
        en: {
          title: "When should the kiosk start taking an order?",
          body: "Without a tap on the screen, the kiosk needs another way to tell when someone’s ready to order. I used the camera above the screen to detect approaching customers. As soon as someone steps up, the kiosk starts listening.\n\nThe project took about a year. I was responsible for the speech recognition and synthesis models and for communication between the modules. Customers could place an order just as they would with a person behind the counter.",
          caption: "A customer tells the kiosk what they’d like to order."
        }
      },
      {
        feature: true, demo: "voice",
        zh: {
          title: "用熟悉的語言對話。",
          body: "機台聽得懂中文、英文、日文和韓文，也會參考鏡頭裡的人物特徵，提供合適的建議，再用語音回答。切換語言，看看同一個問題怎麼問。"
        },
        en: {
          title: "Speak the language you’re most comfortable with.",
          body: "The kiosk understands Mandarin, English, Japanese and Korean. It uses visual cues from the camera to suggest menu items and replies aloud. Switch languages to see how to ask the same question in each one."
        }
      }
    ]
  },
  {
    slug: "smart-sop", year: "2025", image: "assets/workshop.webp", tools: "Python, Computer Vision, Jetson Orin Nano",
    zh: {
      name: "智慧 SOP 監控系統", type: "智慧製造與邊緣運算", role: "獨立開發、現場測試",
      alt: "作業員用電動起子鎖緊電路板上的螺絲，上方的攝影機朝向組裝區即時偵測。",
      coverNote: "攝影機監看組裝步驟的情境示意",
      story: "在產線上，少做一道工序，可能要等到後面才發現整件產品得重做。我為製造業者開發了一套系統，用一支攝影機在作業當下提醒操作人員。"
    },
    en: {
      name: "Smart SOP Monitor", type: "Edge computing", role: "Solo development and on-site testing",
      alt: "An operator tightens screws on a circuit board with an electric screwdriver while an overhead camera tracks the assembly steps in real time.",
      coverNote: "Illustration of a camera-monitored assembly station",
      story: "A missed step on the line can mean redoing a whole assembly. I built a system for a manufacturing partner that uses one camera to flag problems while the operator is still at the workstation."
    },
    sections: [
      {
        split: true, image: "assets/board.webp", width: 1829, height: 1029,
        zh: {
          title: "在工作站就能判斷。",
          body: "我把影像辨識放在工作站旁的 Jetson Orin Nano 上執行。攝影機拍到動作後，系統會在現場比對事先設定好的標準作業程序。\n\n從流程設定、步驟追蹤到作業員用的操作介面，都由我獨立開發。幾次到現場測試、調整後，業者就能在產線上使用這套系統。", caption: "NVIDIA Jetson Orin Nano 開發套件"
        },
        en: {
          title: "Right at the workstation.",
          body: "I set up the vision system on a Jetson Orin Nano beside the workstation. As the camera captures each step, the system checks it against the standard operating procedure.\n\nI built the whole system myself, including the procedure editor, the software that tracks each step and the operator interface. After a few rounds of testing and adjustments on site, the manufacturer could use it on the production line.", caption: "NVIDIA Jetson Orin Nano Developer Kit"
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
      name: "料卷標籤辨識系統", type: "智慧製造與條碼、文字辨識", role: "獨立開發、現場測試",
      alt: "藍色電子零件料卷，卷盤上貼有料號和條碼標籤。",
      coverNote: "電子零件料卷 · 3D 示意圖",
      story: "同一條產線上的電子零件料卷，有的貼著條碼，有的只印了幾行字。我為製造業者開發了一套辨識系統，將料卷放到辨識區域，無需特定方向角度，就可以從不同格式的料卷標籤中讀出指定欄位，再把資料送回產線系統。"
    },
    en: {
      name: "Reel Label Reader", type: "Barcodes and OCR in smart manufacturing", role: "Solo development and on-site testing",
      alt: "A blue component reel with a barcode and part number on its face.",
      coverNote: "Electronic component reel · 3D render",
      story: "On the same production line, some component reels carry barcodes, while others have just a few lines of text. I built a system for a manufacturer that lets operators place a reel in the scanning area at any angle. It reads the required fields across different label formats and sends the data back to the production system."
    },
    sections: [
      {
        split: true, image: "assets/reel-label.webp", width: 1440, height: 960,
        zh: {
          title: "先在卷盤上找到標籤。",
          body: "把料卷換個角度放，條碼就可能離開固定式掃描器的讀取範圍。我讓攝影機拍下整個卷盤，從畫面中找到標籤，再辨識上面的條碼或文字。\n\n從標籤定位、條碼解碼、文字辨識到現場人員用的操作介面，都由我獨立開發。", caption: "料卷標籤上的料號、條碼、批號和數量。3D 示意圖。"
        },
        en: {
          title: "Finding the label on the reel.",
          body: "Turning a reel can move the barcode out of a fixed scanner’s field of view. I used a camera to capture the entire reel so the software could find the label at any angle.\n\nI wrote all the software myself. It locates the label, decodes barcodes and recognizes printed text. I also built the interface operators use on the line.", caption: "Part number, barcode, lot and quantity on a reel label. 3D render."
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
      story: "大一那年，我想修的課一開放就額滿。我需要一直坐在電腦前按重新整理，等待其他同學退選，才能選上那堂課。那個時候我花了一整天，把這件事寫成了程式，沒有 AI，沒有 ChatGPT，爬網站論壇研究python怎麼寫、套件怎麼用，不斷除錯測試。"
    },
    en: {
      name: "Course Grabber", type: "Web automation", role: "Solo development and maintenance",
      alt: "A student viewing the Additional Course Selection screen with a table of courses and yellow Add buttons.",
      coverNote: "Illustration of course registration",
      story: "In my first year of college, a class I wanted filled up as soon as registration opened. I sat at my computer hitting refresh, waiting for someone to drop the class so I could grab the open seat. I spent a whole day writing a script to do it for me. I didn’t have ChatGPT or other AI tools to help, so I dug through websites and forums to learn how to use Python and its libraries, testing and debugging the script as I went."
    },
    sections: [
      {
        split: true, image: "assets/laptop.webp", width: 1600, height: 1133,
        zh: {
          title: "後來，同學也想用。",
          body: "自己用的程式，跑起來就好。交給同學之後，我才發現，他們會想知道程式現在在等名額？還是已經送出選課了？選上了沒有？\n\n我重新調整介面，加上執行紀錄，最後把程式打包，讓沒寫過程式的人也能點一下就開啟。學校每隔一兩個學期就會改版，我也得跟著調整。這至今還是我最喜歡的專案之一。", caption: "筆電情境照"
        },
        en: {
          title: "Then my classmates asked for it.",
          body: "When I was the only one using the script, I was happy as long as it ran. Once I shared it with my classmates, I realized the interface left them guessing. Was it still waiting for a seat? Had it sent their request? Did they get in?\n\nI reworked the interface, added an activity log and packaged the tool so even someone who’d never written code could open it with a click. The university updated its registration site every semester or two, so I kept adapting the tool. It’s still one of my favorite projects.", caption: "Laptop, for illustration."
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
