(() => {
  "use strict";
  const root = document.getElementById("workshop-pets");
  if (!root) return;
  const pets = [
    {
      "names": [
        "月球郵差",
        "月球邮差",
        "Lunar Postbot"
      ],
      "actions": [
        "月光投遞",
        "月光投递",
        "Moonlight Delivery"
      ],
      "lines": [
        "有你的信，寄件人是月亮。",
        "有你的信，寄件人是月亮。",
        "A letter for you, from the Moon."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858588034",
      "key": "01",
      "bg": "#ceeaf2"
    },
    {
      "names": [
        "草莓雪兔",
        "草莓雪兔",
        "Strawberry Snow Bunny"
      ],
      "actions": [
        "草莓啾啾",
        "草莓啾啾",
        "Strawberry Kisses"
      ],
      "lines": [
        "這顆最紅，分你一半。",
        "这颗最红，分你一半。",
        "This one’s the reddest. Half for you!"
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858591136",
      "key": "02",
      "bg": "#ffdee2"
    },
    {
      "names": [
        "露營白柴",
        "露营白柴",
        "Camping Shiba"
      ],
      "actions": [
        "葉子追蹤員",
        "叶子追踪员",
        "Lucky Leaf Catch"
      ],
      "lines": [
        "接到了！今天的幸運葉。",
        "接住了！今天的幸运叶。",
        "Got it! Today’s lucky leaf!"
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858591274",
      "key": "03",
      "bg": "#d6eed9"
    },
    {
      "names": [
        "巴黎烘焙師",
        "巴黎烘焙师",
        "Croissant Dachshund"
      ],
      "actions": [
        "可頌出爐",
        "可颂出炉",
        "Fresh Croissants"
      ],
      "lines": [
        "聽，外皮在喀滋喀滋響！",
        "听，外皮在咔嚓咔嚓响！",
        "Listen to that crust crackle!"
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858593218",
      "key": "04",
      "bg": "#ffe7ca"
    },
    {
      "names": [
        "東京夜空",
        "东京夜空",
        "Tokyo Starlight"
      ],
      "actions": [
        "星拍律動",
        "星拍律动",
        "Star Beat"
      ],
      "lines": [
        "數到三，整座東京一起亮！",
        "数到三，东京一起亮起来！",
        "On three, all of Tokyo lights up!"
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858598700",
      "key": "05",
      "bg": "#e4ddff"
    },
    {
      "names": [
        "京都夏夜",
        "京都夏夜",
        "Kyoto Summer Night"
      ],
      "actions": [
        "扇起夏浪",
        "扇起夏浪",
        "Summer Waves"
      ],
      "lines": [
        "扇子一開，海就來了。",
        "扇子一开，大海就来了。",
        "One flick of my fan brings the sea to you."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858598838",
      "key": "06",
      "bg": "#d3ecfa"
    },
    {
      "names": [
        "溫泉水豚",
        "温泉水豚",
        "Onsen Capybara"
      ],
      "actions": [
        "柑橘湯",
        "柑橘汤",
        "Citrus Soak"
      ],
      "lines": [
        "咕嚕。今天的煩惱冒完了。",
        "咕噜。今天的烦恼都冒完了。",
        "Bloop. That’s the last of today’s worries."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858598949",
      "key": "07",
      "bg": "#ffebbc"
    },
    {
      "names": [
        "古典莊園女僕",
        "古典庄园女仆",
        "Manor Maid"
      ],
      "actions": [
        "拂塵小禮",
        "拂尘小礼",
        "Feather Duster Curtsy"
      ],
      "lines": [
        "亮晶晶的，連灰塵都謝幕了。",
        "亮晶晶的，连灰尘都谢幕了。",
        "All sparkling! Even the dust took a bow."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858599100",
      "key": "08",
      "bg": "#d6efe9"
    },
    {
      "names": [
        "古典莊園執事",
        "古典庄园执事",
        "Manor Butler"
      ],
      "actions": [
        "翡翠午茶",
        "翡翠午茶",
        "Emerald Tea Time"
      ],
      "lines": [
        "三分鐘，正是這壺茶的時候。",
        "三分钟，这壶茶泡得正好。",
        "Three minutes. Just right for this blend."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858599232",
      "key": "09",
      "bg": "#e4e7f2"
    },
    {
      "names": [
        "加班上班族",
        "加班上班族",
        "Overtime Office Worker"
      ],
      "actions": [
        "打卡下班",
        "打卡下班",
        "Clocking Out"
      ],
      "lines": [
        "準時下班，是我唯一達標的 KPI。",
        "准时下班，是我唯一达标的 KPI。",
        "Clocking out on time. The one KPI I hit."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858599344",
      "key": "10",
      "bg": "#f4dfd3"
    },
    {
      "names": [
        "午夜紅線",
        "午夜红线",
        "Midnight Thread"
      ],
      "actions": [
        "紅線繫心",
        "红线系心",
        "Heartstring"
      ],
      "lines": [
        "紅線的另一頭？你低頭看看。",
        "红线的另一头？你低头看看。",
        "The other end of the red thread? Look down."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858630379",
      "key": "11",
      "bg": "#f8d8e2"
    },
    {
      "names": [
        "月夜守密人",
        "月夜守密人",
        "Moonlit Keeper"
      ],
      "actions": [
        "月光心鎖",
        "月光心锁",
        "Moonlit Lock"
      ],
      "lines": [
        "喀噠。你聽，這把鎖只認你。",
        "咔哒。你听，这把锁只认你。",
        "Click. Hear that? This lock only opens for you."
      ],
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3858630679",
      "key": "12",
      "bg": "#d7e5fc"
    }
  ];
  const lang = () => ({"zh-Hant":0, "zh-CN":1, en:2})[document.documentElement.lang] ?? 0;
  const strings = [
  {
    "steam": "前往 Steam 作品頁",
    "replay": "重播動作",
    "watch": "看首波十款桌寵的招牌動作",
    "gallery": "點選角色看動畫"
  },
  {
    "steam": "前往 Steam 作品页",
    "replay": "重播动作",
    "watch": "看首批十款桌宠的招牌动作",
    "gallery": "点击角色看动画"
  },
  {
    "steam": "View item on Steam",
    "replay": "Replay move",
    "watch": "Watch the first ten pets in action",
    "gallery": "Select a pet to see its move"
  }
];
  const video = root.querySelector("video");
  const stage = root.querySelector(".ws-stage");
  const buttons = [...root.querySelectorAll(".ws-pick")];
  const sprite = stage.querySelector("img");
  const link = stage.querySelector("a");
  const replay = stage.querySelector("button");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = Math.max(0, buttons.findIndex(btn => btn.getAttribute("aria-pressed") === "true"));
  let timer;
  let run = 0;
  function play(requested = false) {
    window.clearInterval(timer);
    const token = ++run;
    const key = pets[current].key;
    const frames = Array.from({length:6}, (_, i) => {
      const image = new Image();
      image.src = "assets/images/workshop/" + key + "-" + (i+1) + ".png";
      return image;
    });
    sprite.src = frames[0].src;
    if (!requested && reduced.matches) return;
    Promise.all(frames.map(image => image.decode())).then(() => {
      if (run !== token) return;
      let tick = 0;
      timer = window.setInterval(() => {
        sprite.src = frames[++tick % 6].src;
        if (tick === 24) window.clearInterval(timer);
      }, 160);
    }).catch(() => { if (run === token) sprite.src = frames[0].src; });
  }
  function select(index, requested) {
    current = index;
    const pet = pets[index], local = lang(), copy = strings[local];
    buttons.forEach((btn,i) => {
      btn.setAttribute("aria-pressed", String(i === index));
      btn.querySelector("span").textContent = pets[i].names[local];
    });
    stage.style.setProperty("--pet-color",pet.bg);
    stage.querySelector("h3").textContent = pet.names[local];
    stage.querySelector(".ws-move").textContent = pet.actions[local];
    stage.querySelector("q").textContent = pet.lines[local];
    sprite.alt = pet.names[local] + " · " + pet.actions[local];
    link.textContent = copy.steam + " ↗";
    link.href = pet.url;
    replay.textContent = "↻ " + copy.replay;
    play(requested);
  }
  function translate() {
    const locale = lang();
    video.setAttribute("aria-label", strings[locale].watch);
    Array.from(video.textTracks).forEach((track,i) => {
      track.mode = i === locale ? "showing" : "disabled";
    });
    root.querySelector(".ws-picks").setAttribute("aria-label",strings[locale].gallery);
    select(current,false);
  }
  buttons.forEach((button,i) => button.addEventListener("click", () => {
    select(i,true);
    if (window.innerWidth <= 800 && stage.getBoundingClientRect().top < 50) {
      stage.scrollIntoView({block:"start",behavior:reduced.matches ? "instant" : "smooth"});
    }
  }));
  replay.addEventListener("click",() => play(true));
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  translate();
})();
