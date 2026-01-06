var me = {
    id: 1,
    username: "FullstackDev",
    skills: ["HTML", "CSS", "JS"],
    isHired: false
};
function hireUser(candidate) {
    if (candidate.skills.length >= 3) {
        candidate.isHired = true;
        console.log("\u041F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E, ".concat(candidate.username, "! \u0422\u044B \u043F\u0440\u0438\u043D\u044F\u0442 \u043D\u0430 \u0440\u0430\u0431\u043E\u0442\u0443."));
    }
    else {
        console.log("\u041F\u0440\u043E\u0441\u0442\u0438, ".concat(candidate.username, ", \u043D\u0443\u0436\u043D\u043E \u0443\u0447\u0438\u0442\u044C\u0441\u044F \u0434\u0430\u043B\u044C\u0448\u0435."));
    }
}
hireUser(me);
