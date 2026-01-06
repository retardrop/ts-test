interface User {
  id: number;
  username: string;
  skills: string[];
  isHired: boolean;
}

const me: User = {
  id: 1,
  username: "FullstackDev",
  skills: ["HTML", "CSS", "JS"],
  isHired: false
};

function hireUser(candidate: User) {
  if (candidate.skills.length >= 3) {
    candidate.isHired = true;
    console.log(`Поздравляю, ${candidate.username}! Ты принят на работу.`);
  } else {
    console.log(`Прости, ${candidate.username}, нужно учиться дальше.`);
  }
}

hireUser(me);
