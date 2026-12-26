/**
 * HIBARRA TYPELAB — Built-in Practice Passages & Code Exercises
 */

export const PASSAGES = {
  en: {
    literature: [
      {
        difficulty: 'beginner',
        title: 'Classic Prose',
        text: 'It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness. Books are uniquely portable magic.'
      },
      {
        difficulty: 'intermediate',
        title: 'The Great Gatsby',
        text: 'In my younger and more vulnerable years my father gave me some advice that I\'ve been turning over in my mind ever since. Whenever you feel like criticizing any one, he told me, just remember that all the people in this world haven\'t had the advantages that you\'ve had.'
      },
      {
        difficulty: 'advanced',
        title: 'Moby Dick Reflections',
        text: 'Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.'
      }
    ],
    philosophy: [
      {
        difficulty: 'intermediate',
        title: 'Meditations on Existence',
        text: 'Waste no more time arguing about what a good man should be. Be one. The soul becomes dyed with the color of its thoughts. Happiness depends upon the quality of your thoughts.'
      },
      {
        difficulty: 'advanced',
        title: 'Beyond Truth and Meaning',
        text: 'He who has a why to live for can bear almost any how. Man is something that shall be overcome. What is great in man is that he is a bridge and not a goal.'
      }
    ],
    psychology: [
      {
        difficulty: 'beginner',
        title: 'Mind and Habit',
        text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit. Attention is the taking possession by the mind in clear and vivid form of one out of what seem several simultaneous objects.'
      },
      {
        difficulty: 'advanced',
        title: 'The Unconscious Mind',
        text: 'Until you make the unconscious conscious, it will direct your life and you will call it fate. The meeting of two personalities is like the contact of two chemical substances; if there is any reaction, both are transformed.'
      }
    ],
    'computer science': [
      {
        difficulty: 'beginner',
        title: 'The Art of Code',
        text: 'Programs must be written for people to read, and only incidentally for machines to execute. Good code is its own best documentation.'
      },
      {
        difficulty: 'intermediate',
        title: 'Algorithms and Efficiency',
        text: 'An algorithm must be seen to be believed, and the best way to understand its complexity is through rigorous benchmarking and spatial analysis.'
      },
      {
        difficulty: 'advanced',
        title: 'Software Engineering Principles',
        text: 'Simplicity is prerequisite for reliability. Premature optimization is the root of all evil in modern software architecture design.'
      }
    ],
    technology: [
      {
        difficulty: 'beginner',
        title: 'Digital Evolution',
        text: 'Technology is nothing. What\'s important is that you have a faith in people, that they\'re basically good and smart, and if you give them tools, they\'ll do wonderful things with them.'
      }
    ],
    history: [
      {
        difficulty: 'intermediate',
        title: 'Echoes of the Past',
        text: 'History is not merely a list of dates and battles, but the grand tapestry of human ambition, resilience, discovery, and enduring error.'
      }
    ],
    science: [
      {
        difficulty: 'advanced',
        title: 'The Cosmos and Inquiry',
        text: 'The cosmos is within us. We are made of star-stuff. We are a way for the cosmos to know itself. Somewhere, something incredible is waiting to be known.'
      }
    ],
    'academic writing': [
      {
        difficulty: 'expert',
        title: 'Methodological Rigor',
        text: 'Empirical verification necessitates systematic observation, quantifiable metrics, and reproducible experimental protocols across diverse testing vectors.'
      }
    ],
    'personal development': [
      {
        difficulty: 'beginner',
        title: 'Daily Progress',
        text: 'Every keystroke is progress. Every day is a new milestone. Consistency compounds over time to produce extraordinary transformation.'
      }
    ],
    random: [
      {
        difficulty: 'beginner',
        title: 'Quick Reflexes',
        text: 'The quick brown fox jumps over the lazy dog while typing smoothly across the keyboard with absolute precision and focus.'
      }
    ]
  },
  french: {
    literature: [
      {
        difficulty: 'intermediate',
        title: 'Le Petit Prince',
        text: 'On ne voit bien qu\'avec le cœur. L\'essentiel est invisible pour les yeux. Toutes les grandes personnes ont d\'abord été des enfants, mais peu d\'entre elles s\'en souviennent.'
      }
    ],
    philosophy: [
      {
        difficulty: 'advanced',
        title: 'Pensées sur la Liberté',
        text: 'L\'homme est né libre, et partout il est dans les fers. Penser, c\'est chercher ce que l\'on ne sait pas pour le comprendre.'
      }
    ],
    'computer science': [
      {
        difficulty: 'intermediate',
        title: 'Programmation Élégante',
        text: 'La simplicité est la sophistication suprême. Écrire du code propre demande de la discipline, de la patience et une attention rigoureuse aux détails.'
      }
    ]
  },
  arabic: {
    literature: [
      {
        difficulty: 'intermediate',
        title: 'أدب عربي أصیل',
        text: 'العلم في الصغر كالنقش على الحجر. من طلب العلا سهر الليالي. طلب العلم فريضة على كل مسلم ومسلمة.'
      }
    ],
    philosophy: [
      {
        difficulty: 'advanced',
        title: 'حكمة الحياة',
        text: 'الوقت كالسيف إن لم تقطعه قطعك. من لا يتقدم يتقادم. العقل السليم في الجسم السليم.'
      }
    ],
    'computer science': [
      {
        difficulty: 'beginner',
        title: 'علوم الحاسوب',
        text: 'البرمجة هي فن تحويل الأفكار المجردة إلى تطبيقات عملية تعمل بكفاءة عالية وسرعة فائقة.'
      }
    ]
  }
};

export const CODE_EXERCISES = {
  c: [
    {
      level: 'Beginner',
      topic: 'Variables and Data Types',
      code: `#include <stdio.h>\n\nint main() {\n    int age = 25;\n    float height = 1.75;\n    char initial = 'H';\n    printf("Age: %d, Height: %.2f, Initial: %c\\n", age, height, initial);\n    return 0;\n}`
    },
    {
      level: 'Intermediate',
      topic: 'Control Flow & Loops',
      code: `#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 100; i++) {\n        sum += i;\n    }\n    printf("Sum from 1 to 100 is: %d\\n", sum);\n    return 0;\n}`
    },
    {
      level: 'Advanced',
      topic: 'Pointers and Arrays',
      code: `#include <stdio.h>\n\nvoid reverse(int *arr, int size) {\n    int *start = arr;\n    int *end = arr + size - 1;\n    while (start < end) {\n        int temp = *start;\n        *start = *end;\n        *end = temp;\n        start++;\n        end--;\n    }\n}`
    }
  ],
  python: [
    {
      level: 'Beginner',
      topic: 'Variables and Lists',
      code: `def greet_users(users):\n    for user in users:\n        print(f"Welcome to Hibarra Typelab, {user}!")\n\nif __name__ == "__main__":\n    active_typists = ["Alice", "Bob", "Charlie"]\n    greet_users(active_typists)`
    },
    {
      level: 'Intermediate',
      topic: 'Dictionaries and Algorithms',
      code: `def analyze_frequencies(text):\n    freq = {}\n    for char in text:\n        freq[char] = freq.get(char, 0) + 1\n    return sorted(freq.items(), key=lambda x: x[1], reverse=True)`
    },
    {
      level: 'Advanced',
      topic: 'Classes and Object Orientation',
      code: `class TypingSession:\n    def __init__(self, wpm, accuracy):\n        self.wpm = wpm\n        self.accuracy = accuracy\n        self.timestamp = datetime.now()\n\n    def is_mastery(self):\n        return self.wpm >= 80 and self.accuracy >= 98.0`
    }
  ]
};
