// Page markup. Behaviour lives in lib/client.js.
export const markup = "<canvas id=\"stage\" role=\"img\" aria-label=\"Three candles, a wooden cross and a rosary on a stone ledge in a dark chapel niche\"></canvas>\n" +
  "<header><b>Konsey Espirityèl</b><div id=\"nav\" hidden><button id=\"lang\">English</button><button id=\"sign\" hidden></button></div></header>\n" +
  "<nav id=\"tabs\" hidden></nav>\n" +
  "<main>\n" +
  "<section class=\"v\" id=\"v1\"><h1 id=\"hi\">Vini jan ou ye</h1><div class=\"langs\" id=\"langs\" role=\"group\" aria-label=\"Choose your language\"></div></section>\n" +
  "<section class=\"v\" id=\"v2\" hidden><h1><label for=\"msg\" data-t=\"ask\">What's on your heart?</label></h1>\n" +
  "<textarea id=\"msg\" maxlength=\"1500\"></textarea><div class=\"feel\" id=\"moods\"></div>\n" +
  "<button class=\"go\" id=\"send\" data-t=\"send\">Seek peace</button>\n" +
  "<p class=\"fine\" data-t=\"ai\"></p><p class=\"fine\"><b data-t=\"help\"></b></p></section>\n" +
  "<section class=\"v\" id=\"v3\" aria-live=\"polite\" hidden><p id=\"rep\"></p><p id=\"pray\"></p><p id=\"sig\">Sanktyè<small data-t=\"who\"></small></p>\n" +
  "<div class=\"acts\"><button id=\"hm\" class=\"x\" data-t=\"hm\"></button><button id=\"hear\" class=\"x\" data-t=\"hear\"></button><button id=\"make\" class=\"x\" data-t=\"make\"></button><button id=\"keep\" class=\"x\" data-t=\"keep\"></button><button id=\"more\" class=\"lit\"></button><button id=\"again\" data-t=\"again\"></button></div>\n" +
  "<p class=\"fine\" id=\"note\" role=\"status\"></p><img id=\"pic\" alt=\"\" hidden><button id=\"share\" class=\"go\" hidden></button><p class=\"fine\"><b data-t=\"help\" id=\"h3\"></b></p></section>\n" +
  "<section class=\"v\" id=\"v4\" hidden><h2 data-t=\"jt\"></h2><div id=\"list\"></div><div class=\"acts\"><button id=\"back\" data-t=\"again\"></button></div></section>\n" +
  "<section class=\"v\" id=\"v5\" hidden><div id=\"r1\"><h1 id=\"rt\"></h1><div class=\"feel\" id=\"rs\"></div><div class=\"row\"><button class=\"go\" id=\"rgo\"></button><button id=\"rres\" class=\"lit\" hidden></button></div><ol id=\"rl\"></ol><p class=\"fine\" id=\"rn\"></p></div>\n" +
  "<div id=\"r2\" hidden><div id=\"beads\" role=\"img\"></div><p class=\"fine\" id=\"rm\"></p><h2 id=\"rh\"></h2><p class=\"fine\" id=\"rr\"></p><p id=\"rp\" aria-live=\"polite\"></p><div id=\"rb\"><button id=\"rpv\"></button><button class=\"go\" id=\"rnx\"></button></div></div></section>\n" +
  "<section class=\"v\" id=\"v6\" hidden><h1 id=\"ct\"></h1><form id=\"cform\"><input id=\"cn\" maxlength=\"24\" autocomplete=\"off\"><button class=\"go\" id=\"cb\"></button></form><p class=\"fine\" id=\"cf\"></p><div id=\"cl\"></div></section>\n" +
  "<section class=\"v\" id=\"v7\" hidden><h1 id=\"pt\"></h1><div class=\"langs\" id=\"pl\"></div></section>\n" +
  "</main>\n" +
  "<section class=\"verse\"><span data-t=\"vt\">Today's verse</span><p id=\"vq\"></p><span id=\"vr\"></span><div class=\"acts\" id=\"td\"><button id=\"tr\"></button><button id=\"tc\"></button></div></section>\n" +
  "<footer><a href=\"/privacy\">Privacy</a></footer>";
