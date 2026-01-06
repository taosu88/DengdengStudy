const GAME_DATA = {
    chapters: [
        {
            id: 1,
            title: "我的可爱猫咪",
            titleEn: "My Cute Cat",
            image: "🐱",
            lock: false,
            content: `I have a cute cat. Her name is Mimi. She has big eyes and soft fur. Mimi likes to play with balls. She can catch mice very well. Every morning, she says "meow, meow" to me. I love my cute cat very much. She is my good friend.`,
            highlightWords: ["cat", "cute", "name", "eyes", "fur", "play", "ball", "catch", "mice", "morning", "meow", "friend"],
            sentences: [
                "I have a cute cat.",
                "Her name is Mimi.",
                "She has big eyes and soft fur.",
                "Mimi likes to play with balls.",
                "She can catch mice very well.",
                "Every morning, she says 'meow, meow' to me.",
                "I love my cute cat very much.",
                "She is my good friend."
            ],
            wordGames: {
                matchPairs: [
                    { english: "cat", chinese: "猫咪" },
                    { english: "cute", chinese: "可爱的" },
                    { english: "eyes", chinese: "眼睛" },
                    { english: "fur", chinese: "皮毛" },
                    { english: "play", chinese: "玩" },
                    { english: "friend", chinese: "朋友" }
                ],
                fillBlanks: [
                    {
                        sentence: "I have a cute ______.",
                        options: ["cat", "dog", "fish"],
                        correct: "cat"
                    },
                    {
                        sentence: "Mimi has big ______.",
                        options: ["ears", "eyes", "nose"],
                        correct: "eyes"
                    },
                    {
                        sentence: "She is my good ______.",
                        options: ["friend", "brother", "sister"],
                        correct: "friend"
                    },
                    {
                        sentence: "Mimi likes to ______ with balls.",
                        options: ["play", "run", "sleep"],
                        correct: "play"
                    },
                    {
                        sentence: "The cat has soft ______.",
                        options: ["fur", "hair", "skin"],
                        correct: "fur"
                    }
                ],
                spellingWords: ["cat", "eyes", "play", "friend", "mimi"]
            },
            quiz: [
                {
                    question: "What is the cat's name?",
                    options: ["Mimi", "Kitty", "Tiger"],
                    correct: "Mimi"
                },
                {
                    question: "What does Mimi have?",
                    options: ["Big ears", "Big eyes", "Big nose"],
                    correct: "Big eyes"
                },
                {
                    question: "What does Mimi like to do?",
                    options: ["Sleep", "Play with balls", "Read books"],
                    correct: "Play with balls"
                },
                {
                    question: "What can Mimi catch very well?",
                    options: ["Birds", "Mice", "Fish"],
                    correct: "Mice"
                },
                {
                    question: "What does Mimi say every morning?",
                    options: ["Woof woof", "Meow meow", "Quack quack"],
                    correct: "Meow meow"
                }
            ]
        },
        {
            id: 2,
            title: "快乐的周末",
            titleEn: "A Happy Weekend",
            image: "🎉",
            lock: false,
            content: `Last weekend was very happy. On Saturday morning, I went to the park with my family. We flew kites in the green grass. The sky was blue and the sun was warm. In the afternoon, I watered the flowers in the garden. On Sunday, I read a storybook and did my homework. I had a wonderful weekend!`,
            highlightWords: ["weekend", "happy", "Saturday", "park", "family", "fly", "kites", "grass", "sky", "blue", "sun", "warm", "water", "flowers", "garden", "Sunday", "read", "storybook", "homework", "wonderful"],
            sentences: [
                "Last weekend was very happy.",
                "On Saturday morning, I went to the park with my family.",
                "We flew kites in the green grass.",
                "The sky was blue and the sun was warm.",
                "In the afternoon, I watered the flowers in the garden.",
                "On Sunday, I read a storybook and did my homework.",
                "I had a wonderful weekend!"
            ],
            wordGames: {
                matchPairs: [
                    { english: "weekend", chinese: "周末" },
                    { english: "park", chinese: "公园" },
                    { english: "family", chinese: "家庭" },
                    { english: "kites", chinese: "风筝" },
                    { english: "flowers", chinese: "花" },
                    { english: "sun", chinese: "太阳" }
                ],
                fillBlanks: [
                    {
                        sentence: "I went to the ______ with my family.",
                        options: ["school", "park", "zoo"],
                        correct: "park"
                    },
                    {
                        sentence: "We flew ______ in the grass.",
                        options: ["birds", "kites", "balls"],
                        correct: "kites"
                    },
                    {
                        sentence: "The sky was ______.",
                        options: ["green", "blue", "red"],
                        correct: "blue"
                    },
                    {
                        sentence: "I ______ the flowers in the garden.",
                        options: ["ate", "watered", "picked"],
                        correct: "watered"
                    },
                    {
                        sentence: "I had a ______ weekend!",
                        options: ["sad", "happy", "boring"],
                        correct: "happy"
                    }
                ],
                spellingWords: ["park", "kites", "sun", "happy", "blue", "weekend"]
            },
            quiz: [
                {
                    question: "When did the writer go to the park?",
                    options: ["Sunday morning", "Saturday morning", "Friday afternoon"],
                    correct: "Saturday morning"
                },
                {
                    question: "What did the writer do in the park?",
                    options: ["Played football", "Flew kites", "Swam"],
                    correct: "Flew kites"
                },
                {
                    question: "What color was the sky?",
                    options: ["Blue", "Green", "Yellow"],
                    correct: "Blue"
                },
                {
                    question: "What did the writer do on Sunday afternoon?",
                    options: ["Went to the zoo", "Read a storybook", "Visited grandparents"],
                    correct: "Read a storybook"
                },
                {
                    question: "How was the weekend?",
                    options: ["Boring", "Sad", "Happy"],
                    correct: "Happy"
                }
            ]
        },
        {
            id: 3,
            title: "聪明的乌鸦",
            titleEn: "The Clever Crow",
            image: "🐦‍⬛",
            lock: false,
            content: `A crow was very thirsty. She found a bottle with a little water in it. But the bottle was tall and the neck was narrow. She couldn't reach the water. The clever crow had an idea. She picked up small stones and put them into the bottle one by one. Slowly, the water rose up. At last, the crow could drink the water. She was very happy!`,
            highlightWords: ["crow", "thirsty", "bottle", "water", "tall", "narrow", "reach", "clever", "idea", "stones", "rose", "drink", "happy"],
            sentences: [
                "A crow was very thirsty.",
                "She found a bottle with a little water in it.",
                "But the bottle was tall and the neck was narrow.",
                "She couldn't reach the water.",
                "The clever crow had an idea.",
                "She picked up small stones and put them into the bottle one by one.",
                "Slowly, the water rose up.",
                "At last, the crow could drink the water.",
                "She was very happy!"
            ],
            wordGames: {
                matchPairs: [
                    { english: "crow", chinese: "乌鸦" },
                    { english: "thirsty", chinese: "口渴的" },
                    { english: "bottle", chinese: "瓶子" },
                    { english: "clever", chinese: "聪明的" },
                    { english: "stones", chinese: "石头" },
                    { english: "water", chinese: "水" }
                ],
                fillBlanks: [
                    {
                        sentence: "The crow was very ______.",
                        options: ["hungry", "thirsty", "tired"],
                        correct: "thirsty"
                    },
                    {
                        sentence: "She found a ______ with water.",
                        options: ["cup", "bottle", "glass"],
                        correct: "bottle"
                    },
                    {
                        sentence: "The crow was very ______.",
                        options: ["silly", "clever", "lazy"],
                        correct: "clever"
                    },
                    {
                        sentence: "She put ______ into the bottle.",
                        options: ["leaves", "stones", "sand"],
                        correct: "stones"
                    },
                    {
                        sentence: "The water ______ up slowly.",
                        options: ["fell", "rose", "ran"],
                        correct: "rose"
                    }
                ],
                spellingWords: ["crow", "water", "clever", "stones", "happy", "drink"]
            },
            quiz: [
                {
                    question: "Why was the crow thirsty?",
                    options: ["She flew too long", "It was a hot day", "The text doesn't say"],
                    correct: "The text doesn't say"
                },
                {
                    question: "What did the crow find?",
                    options: ["A lake", "A bottle with water", "A river"],
                    correct: "A bottle with water"
                },
                {
                    question: "How did the crow drink the water?",
                    options: ["Used a cup", "Put stones into the bottle", "Asked for help"],
                    correct: "Put stones into the bottle"
                },
                {
                    question: "What kind of bird was it?",
                    options: ["A sparrow", "A crow", "A pigeon"],
                    correct: "A crow"
                },
                {
                    question: "How did the crow feel at the end?",
                    options: ["Sad", "Happy", "Angry"],
                    correct: "Happy"
                }
            ]
        },
        {
            id: 4,
            title: "我最喜欢的水果",
            titleEn: "My Favorite Fruit",
            image: "🍓",
            lock: false,
            content: `My favorite fruit is strawberry. It is red and looks like a small heart. Strawberries are sweet and juicy. I like to eat them with sugar and milk. My mother makes strawberry juice for me. In summer, we often go to the strawberry farm to pick fresh strawberries. I love strawberries because they are delicious and healthy!`,
            highlightWords: ["favorite", "fruit", "strawberry", "red", "heart", "sweet", "juicy", "sugar", "milk", "juice", "summer", "farm", "fresh", "delicious", "healthy"],
            sentences: [
                "My favorite fruit is strawberry.",
                "It is red and looks like a small heart.",
                "Strawberries are sweet and juicy.",
                "I like to eat them with sugar and milk.",
                "My mother makes strawberry juice for me.",
                "In summer, we often go to the strawberry farm to pick fresh strawberries.",
                "I love strawberries because they are delicious and healthy!"
            ],
            wordGames: {
                matchPairs: [
                    { english: "favorite", chinese: "最喜欢的" },
                    { english: "strawberry", chinese: "草莓" },
                    { english: "sweet", chinese: "甜的" },
                    { english: "juicy", chinese: "多汁的" },
                    { english: "fresh", chinese: "新鲜的" },
                    { english: "healthy", chinese: "健康的" }
                ],
                fillBlanks: [
                    {
                        sentence: "My favorite fruit is ______.",
                        options: ["apple", "banana", "strawberry"],
                        correct: "strawberry"
                    },
                    {
                        sentence: "Strawberries are ______ and juicy.",
                        options: ["sour", "salty", "sweet"],
                        correct: "sweet"
                    },
                    {
                        sentence: "Strawberries look like a small ______.",
                        options: ["ball", "heart", "star"],
                        correct: "heart"
                    },
                    {
                        sentence: "I like to eat strawberries with ______.",
                        options: ["sugar and milk", "meat", "fish"],
                        correct: "sugar and milk"
                    },
                    {
                        sentence: "Strawberries are ______ and healthy.",
                        options: ["delicious", "boring", "expensive"],
                        correct: "delicious"
                    }
                ],
                spellingWords: ["strawberry", "sweet", "fresh", "juice", "summer", "red"]
            },
            quiz: [
                {
                    question: "What is the writer's favorite fruit?",
                    options: ["Apple", "Strawberry", "Banana"],
                    correct: "Strawberry"
                },
                {
                    question: "What color are strawberries?",
                    options: ["Red", "Yellow", "Green"],
                    correct: "Red"
                },
                {
                    question: "What does strawberry look like?",
                    options: ["A ball", "A heart", "A star"],
                    correct: "A heart"
                },
                {
                    question: "Who makes strawberry juice?",
                    options: ["Father", "Mother", "Grandma"],
                    correct: "Mother"
                },
                {
                    question: "Where do they pick fresh strawberries?",
                    options: ["Supermarket", "Strawberry farm", "School"],
                    correct: "Strawberry farm"
                }
            ]
        },
        {
            id: 5,
            title: "参观动物园",
            titleEn: "Visiting the Zoo",
            image: "🦁",
            lock: false,
            content: `Last Sunday, my family visited the zoo. It was a sunny day. We saw many animals there. The elephants had long noses. The giraffes were very tall. The monkeys were funny. They climbed up and down the trees. The pandas ate bamboo happily. I took many photos with the animals. I had a great time at the zoo!`,
            highlightWords: ["zoo", "Sunday", "family", "sunny", "animals", "elephants", "long", "noses", "giraffes", "tall", "monkeys", "funny", "climbed", "trees", "pandas", "bamboo", "happily", "photos", "great"],
            sentences: [
                "Last Sunday, my family visited the zoo.",
                "It was a sunny day.",
                "We saw many animals there.",
                "The elephants had long noses.",
                "The giraffes were very tall.",
                "The monkeys were funny.",
                "They climbed up and down the trees.",
                "The pandas ate bamboo happily.",
                "I took many photos with the animals.",
                "I had a great time at the zoo!"
            ],
            wordGames: {
                matchPairs: [
                    { english: "zoo", chinese: "动物园" },
                    { english: "elephants", chinese: "大象" },
                    { english: "giraffes", chinese: "长颈鹿" },
                    { english: "monkeys", chinese: "猴子" },
                    { english: "pandas", chinese: "熊猫" },
                    { english: "bamboo", chinese: "竹子" }
                ],
                fillBlanks: [
                    {
                        sentence: "We visited the ______ last Sunday.",
                        options: ["museum", "zoo", "library"],
                        correct: "zoo"
                    },
                    {
                        sentence: "The elephants have ______ noses.",
                        options: ["short", "long", "small"],
                        correct: "long"
                    },
                    {
                        sentence: "The giraffes were very ______.",
                        options: ["short", "small", "tall"],
                        correct: "tall"
                    },
                    {
                        sentence: "The monkeys were very ______.",
                        options: ["boring", "funny", "sleepy"],
                        correct: "funny"
                    },
                    {
                        sentence: "Pandas eat ______.",
                        options: ["fish", "meat", "bamboo"],
                        correct: "bamboo"
                    }
                ],
                spellingWords: ["zoo", "tall", "funny", "panda", "sunny", "family"]
            },
            quiz: [
                {
                    question: "When did the family visit the zoo?",
                    options: ["Last Saturday", "Last Sunday", "Last Friday"],
                    correct: "Last Sunday"
                },
                {
                    question: "What was the weather like?",
                    options: ["Rainy", "Cloudy", "Sunny"],
                    correct: "Sunny"
                },
                {
                    question: "Which animal has a long nose?",
                    options: ["Giraffe", "Elephant", "Monkey"],
                    correct: "Elephant"
                },
                {
                    question: "What did the monkeys do?",
                    options: ["Slept", "Climbed trees", "Swam"],
                    correct: "Climbed trees"
                },
                {
                    question: "What did the writer do at the zoo?",
                    options: ["Slept", "Took photos", "Read books"],
                    correct: "Took photos"
                }
            ]
        },
        {
            id: 6,
            title: "我的家人",
            titleEn: "My Family",
            image: "👨‍👩‍👧",
            lock: false,
            content: `There are four people in my family. They are my father, my mother, my brother and me. My father is tall and strong. He works in a hospital. My mother is kind and beautiful. She cooks delicious food for us. My brother is younger than me. He is cute and naughty. I love my family very much. We are a happy family!`,
            highlightWords: ["family", "father", "mother", "brother", "tall", "strong", "works", "hospital", "kind", "beautiful", "cooks", "delicious", "younger", "cute", "naughty", "happy"],
            sentences: [
                "There are four people in my family.",
                "They are my father, my mother, my brother and me.",
                "My father is tall and strong.",
                "He works in a hospital.",
                "My mother is kind and beautiful.",
                "She cooks delicious food for us.",
                "My brother is younger than me.",
                "He is cute and naughty.",
                "I love my family very much.",
                "We are a happy family!"
            ],
            wordGames: {
                matchPairs: [
                    { english: "family", chinese: "家庭" },
                    { english: "father", chinese: "父亲" },
                    { english: "mother", chinese: "母亲" },
                    { english: "brother", chinese: "兄弟" },
                    { english: "strong", chinese: "强壮的" },
                    { english: "kind", chinese: "善良的" }
                ],
                fillBlanks: [
                    {
                        sentence: "There are ______ people in my family.",
                        options: ["three", "four", "five"],
                        correct: "four"
                    },
                    {
                        sentence: "My father is ______ and strong.",
                        options: ["short", "tall", "thin"],
                        correct: "tall"
                    },
                    {
                        sentence: "My mother is ______ and beautiful.",
                        options: ["mean", "kind", "busy"],
                        correct: "kind"
                    },
                    {
                        sentence: "My brother is ______ than me.",
                        options: ["older", "younger", "bigger"],
                        correct: "younger"
                    },
                    {
                        sentence: "We are a ______ family.",
                        options: ["sad", "happy", "angry"],
                        correct: "happy"
                    }
                ],
                spellingWords: ["family", "mother", "father", "happy", "tall", "young"]
            },
            quiz: [
                {
                    question: "How many people are in the family?",
                    options: ["3", "4", "5"],
                    correct: "4"
                },
                {
                    question: "Where does father work?",
                    options: ["School", "Hospital", "Office"],
                    correct: "Hospital"
                },
                {
                    question: "What is mother like?",
                    options: ["Mean and ugly", "Kind and beautiful", "Quiet and shy"],
                    correct: "Kind and beautiful"
                },
                {
                    question: "How is the brother compared to the writer?",
                    options: ["Older", "Younger", "Same age"],
                    correct: "Younger"
                },
                {
                    question: "What kind of family are they?",
                    options: ["Sad", "Happy", "Angry"],
                    correct: "Happy"
                }
            ]
        },
        {
            id: 7,
            title: "在公园里",
            titleEn: "In the Park",
            image: "🌳",
            lock: false,
            content: `There is a beautiful park near my home. Every day, I go to the park after school. There are many trees and flowers in the park. The flowers are colorful. Birds sing in the trees. Children play on the swings. Some people have a picnic on the grass. The lake is very clear. I can see fish swimming in the water. I love this park very much.`,
            highlightWords: ["park", "beautiful", "home", "school", "trees", "flowers", "colorful", "birds", "sing", "children", "swings", "picnic", "grass", "lake", "clear", "fish", "swimming", "water"],
            sentences: [
                "There is a beautiful park near my home.",
                "Every day, I go to the park after school.",
                "There are many trees and flowers in the park.",
                "The flowers are colorful.",
                "Birds sing in the trees.",
                "Children play on the swings.",
                "Some people have a picnic on the grass.",
                "The lake is very clear.",
                "I can see fish swimming in the water.",
                "I love this park very much."
            ],
            wordGames: {
                matchPairs: [
                    { english: "park", chinese: "公园" },
                    { english: "trees", chinese: "树" },
                    { english: "flowers", chinese: "花" },
                    { english: "birds", chinese: "鸟" },
                    { english: "swings", chinese: "秋千" },
                    { english: "lake", chinese: "湖" }
                ],
                fillBlanks: [
                    {
                        sentence: "There is a ______ park near my home.",
                        options: ["ugly", "beautiful", "dirty"],
                        correct: "beautiful"
                    },
                    {
                        sentence: "I go to the park after ______.",
                        options: ["dinner", "school", "breakfast"],
                        correct: "school"
                    },
                    {
                        sentence: "The flowers are very ______.",
                        options: ["smelly", "colorful", "boring"],
                        correct: "colorful"
                    },
                    {
                        sentence: "Birds ______ in the trees.",
                        options: ["sleep", "sing", "eat"],
                        correct: "sing"
                    },
                    {
                        sentence: "The lake is very ______.",
                        options: ["cloudy", "dirty", "clear"],
                        correct: "clear"
                    }
                ],
                spellingWords: ["park", "trees", "birds", "happy", "clear", "home"]
            },
            quiz: [
                {
                    question: "Where is the park?",
                    options: ["Near the school", "Near the writer's home", "In the city center"],
                    correct: "Near the writer's home"
                },
                {
                    question: "When does the writer go to the park?",
                    options: ["Before school", "After school", "At night"],
                    correct: "After school"
                },
                {
                    question: "What do birds do in the trees?",
                    options: ["Sleep", "Sing", "Build nests"],
                    correct: "Sing"
                },
                {
                    question: "Where do children play?",
                    options: ["On the swings", "In the lake", "On the road"],
                    correct: "On the swings"
                },
                {
                    question: "What can the writer see in the lake?",
                    options: ["Boats", "Fish", "Ducks"],
                    correct: "Fish"
                }
            ]
        },
        {
            id: 8,
            title: "在学校",
            titleEn: "At School",
            image: "🏫",
            lock: false,
            content: `I go to a primary school. My school is big and beautiful. There are many classrooms in my school. I have a nice classroom. There is a big library and a computer room. I like to read books in the library. I have many friends at school. We study together and play together. My teachers are kind and patient. I am happy at school every day.`,
            highlightWords: ["primary", "school", "big", "beautiful", "classrooms", "library", "computer", "read", "books", "friends", "study", "together", "teachers", "kind", "patient", "happy"],
            sentences: [
                "I go to a primary school.",
                "My school is big and beautiful.",
                "There are many classrooms in my school.",
                "I have a nice classroom.",
                "There is a big library and a computer room.",
                "I like to read books in the library.",
                "I have many friends at school.",
                "We study together and play together.",
                "My teachers are kind and patient.",
                "I am happy at school every day."
            ],
            wordGames: {
                matchPairs: [
                    { english: "school", chinese: "学校" },
                    { english: "classroom", chinese: "教室" },
                    { english: "library", chinese: "图书馆" },
                    { english: "friends", chinese: "朋友" },
                    { english: "teachers", chinese: "老师" },
                    { english: "study", chinese: "学习" }
                ],
                fillBlanks: [
                    {
                        sentence: "I go to a ______ school.",
                        options: ["big", "small", "old"],
                        correct: "big"
                    },
                    {
                        sentence: "My school is ______ and beautiful.",
                        options: ["ugly", "big", "dirty"],
                        correct: "big"
                    },
                    {
                        sentence: "I like to read books in the ______.",
                        options: ["classroom", "library", "gym"],
                        correct: "library"
                    },
                    {
                        sentence: "I have many ______ at school.",
                        options: ["books", "friends", "pencils"],
                        correct: "friends"
                    },
                    {
                        sentence: "My teachers are kind and ______.",
                        options: ["busy", "patient", "angry"],
                        correct: "patient"
                    }
                ],
                spellingWords: ["school", "happy", "friends", "library", "study", "big"]
            },
            quiz: [
                {
                    question: "What kind of school does the writer go to?",
                    options: ["High school", "Primary school", "University"],
                    correct: "Primary school"
                },
                {
                    question: "How is the school?",
                    options: ["Small and old", "Big and beautiful", "Far away"],
                    correct: "Big and beautiful"
                },
                {
                    question: "Where does the writer read books?",
                    options: ["Classroom", "Library", "Cafeteria"],
                    correct: "Library"
                },
                {
                    question: "What do the writer and friends do together?",
                    options: ["Study and play", "Sleep", "Fight"],
                    correct: "Study and play"
                },
                {
                    question: "How are the teachers?",
                    options: ["Mean and strict", "Kind and patient", "Busy and angry"],
                    correct: "Kind and patient"
                }
            ]
        },
        {
            id: 9,
            title: "四季的变化",
            titleEn: "The Four Seasons",
            image: "🍂",
            lock: false,
            content: `There are four seasons in a year. Spring is warm and flowers bloom. The trees turn green. Summer is hot and the sun shines brightly. Children like to swim in the pool. Autumn is cool and leaves turn yellow and brown. Farmers harvest crops. Winter is cold and it often snows. Children make snowmen and have fun. I love all the seasons!`,
            highlightWords: ["seasons", "year", "spring", "warm", "bloom", "trees", "green", "summer", "hot", "sun", "shines", "swim", "pool", "autumn", "cool", "leaves", "yellow", "brown", "farmers", "harvest", "crops", "winter", "cold", "snow", "snowmen"],
            sentences: [
                "There are four seasons in a year.",
                "Spring is warm and flowers bloom.",
                "The trees turn green.",
                "Summer is hot and the sun shines brightly.",
                "Children like to swim in the pool.",
                "Autumn is cool and leaves turn yellow and brown.",
                "Farmers harvest crops.",
                "Winter is cold and it often snows.",
                "Children make snowmen and have fun.",
                "I love all the seasons!"
            ],
            wordGames: {
                matchPairs: [
                    { english: "seasons", chinese: "季节" },
                    { english: "spring", chinese: "春天" },
                    { english: "summer", chinese: "夏天" },
                    { english: "autumn", chinese: "秋天" },
                    { english: "winter", chinese: "冬天" },
                    { english: "leaves", chinese: "叶子" }
                ],
                fillBlanks: [
                    {
                        sentence: "There are four ______ in a year.",
                        options: ["months", "seasons", "weeks"],
                        correct: "seasons"
                    },
                    {
                        sentence: "______ is warm and flowers bloom.",
                        options: ["Summer", "Spring", "Winter"],
                        correct: "Spring"
                    },
                    {
                        sentence: "______ is hot and the sun shines.",
                        options: ["Spring", "Summer", "Autumn"],
                        correct: "Summer"
                    },
                    {
                        sentence: "In autumn, leaves turn ______.",
                        options: ["Green", "Yellow and brown", "Red only"],
                        correct: "Yellow and brown"
                    },
                    {
                        sentence: "In winter, it often ______.",
                        options: ["rains", "snows", "thunders"],
                        correct: "snows"
                    }
                ],
                spellingWords: ["spring", "summer", "winter", "green", "snow", "warm"]
            },
            quiz: [
                {
                    question: "How many seasons are there in a year?",
                    options: ["2", "4", "6"],
                    correct: "4"
                },
                {
                    question: "What happens in spring?",
                    options: ["Flowers bloom", "It snows", "Leaves fall"],
                    correct: "Flowers bloom"
                },
                {
                    question: "What do children like to do in summer?",
                    options: ["Make snowmen", "Swim in the pool", "Read books"],
                    correct: "Swim in the pool"
                },
                {
                    question: "What do farmers do in autumn?",
                    options: ["Plant crops", "Harvest crops", "Sleep"],
                    correct: "Harvest crops"
                },
                {
                    question: "What do children do in winter?",
                    options: ["Swim", "Make snowmen", "Pick flowers"],
                    correct: "Make snowmen"
                }
            ]
        },
        {
            id: 10,
            title: "我最好的朋友",
            titleEn: "My Best Friend",
            image: "👫",
            lock: false,
            content: `My best friend's name is Lily. She is a girl with long hair and big eyes. Lily is smart and helpful. We sit in the same row in the classroom. We go to school together every day. We often help each other. When I have problems, she always helps me. When she is sad, I comfort her. We are best friends forever. I am lucky to have such a good friend.`,
            highlightWords: ["best", "friend", "Lily", "girl", "long", "hair", "eyes", "smart", "helpful", "row", "classroom", "school", "together", "help", "problems", "always", "comfort", "sad", "lucky", "forever"],
            sentences: [
                "My best friend's name is Lily.",
                "She is a girl with long hair and big eyes.",
                "Lily is smart and helpful.",
                "We sit in the same row in the classroom.",
                "We go to school together every day.",
                "We often help each other.",
                "When I have problems, she always helps me.",
                "When she is sad, I comfort her.",
                "We are best friends forever.",
                "I am lucky to have such a good friend."
            ],
            wordGames: {
                matchPairs: [
                    { english: "friend", chinese: "朋友" },
                    { english: "smart", chinese: "聪明的" },
                    { english: "helpful", chinese: "乐于助人的" },
                    { english: "classroom", chinese: "教室" },
                    { english: "together", chinese: "一起" },
                    { english: "comfort", chinese: "安慰" }
                ],
                fillBlanks: [
                    {
                        sentence: "My best friend's name is ______.",
                        options: ["Tom", "Lily", "John"],
                        correct: "Lily"
                    },
                    {
                        sentence: "Lily is smart and ______.",
                        options: ["lazy", "helpful", "rude"],
                        correct: "helpful"
                    },
                    {
                        sentence: "We go to school ______ every day.",
                        options: ["alone", "together", "sometimes"],
                        correct: "together"
                    },
                    {
                        sentence: "When I have problems, she ______ helps me.",
                        options: ["never", "sometimes", "always"],
                        correct: "always"
                    },
                    {
                        sentence: "We are best friends ______.",
                        options: ["sometimes", "forever", "never"],
                        correct: "forever"
                    }
                ],
                spellingWords: ["friend", "Lily", "smart", "happy", "school", "help"]
            },
            quiz: [
                {
                    question: "What is the friend's name?",
                    options: ["Lily", "Lucy", "Anna"],
                    correct: "Lily"
                },
                {
                    question: "What does Lily look like?",
                    options: ["Short hair", "Long hair and big eyes", "Curly hair"],
                    correct: "Long hair and big eyes"
                },
                {
                    question: "What kind of person is Lily?",
                    options: ["Lazy and selfish", "Smart and helpful", "Quiet and shy"],
                    correct: "Smart and helpful"
                },
                {
                    question: "Where do they sit?",
                    options: ["Different rows", "The same row", "Back of class"],
                    correct: "The same row"
                },
                {
                    question: "What does the writer think of having such a friend?",
                    options: ["Unlucky", "Lucky", "Boring"],
                    correct: "Lucky"
                }
            ]
        }
    ],
    medals: [
        {
            id: 1,
            name: "伴读小能手",
            icon: "🎧",
            requirement: 3
        },
        {
            id: 2,
            name: "单词小达人",
            icon: "🔤",
            requirement: 6
        },
        {
            id: 3,
            name: "阅读小冠军",
            icon: "📖",
            requirement: 9
        },
        {
            id: 4,
            name: "英语阅读大师",
            icon: "🏆",
            requirement: 10
        }
    ],
    tips: [
        { word: "cat", tip: "注意/kæt/的发音，嘴巴张大" },
        { word: "eyes", tip: "复数形式，/aɪz/发音" },
        { word: "friend", tip: "/frɛnd/，不要读成/fraɪnd/" },
        { word: "the", tip: "定冠词，发音为/ðə/或/ðiː/" },
        { word: "water", tip: "美式发音/'wɔːtər/，注意卷舌" },
        { word: "have", tip: "助动词，发音为/hæv/" },
        { word: "she", tip: "人称代词，/ʃiː/发音" },
        { word: "play", tip: "双元音/eɪ/，从e滑向ɪ" }
    ]
};
