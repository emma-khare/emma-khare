/*
 * Real-life example photos shown inside the written lessons.
 * Each photo is placed right after the paragraph that matches `after`.
 */
(() => {
  'use strict';

  window.COURSE_PHOTOS = {
    '1': [
      {
        src: 'ui/img/example-day01-menu.jpg',
        alt: 'A customer reads an open paper menu at a restaurant table while cooks work behind the open kitchen counter.',
        tag: 'Restaurant menu',
        title: 'A restaurant menu is an interface',
        caption: 'You do not need to know how the kitchen cooks. You need to know what you can order, what it costs, and what you will get.',
        after: 'For example, a restaurant menu is an interface.',
      },
      {
        src: 'ui/img/example-day01-cafeteria.jpg',
        alt: 'Students holding colorful lunch trays wait at a bright school cafeteria serving counter while kitchen staff serve food.',
        tag: 'School cafeteria',
        title: 'The school lunch system in real life',
        caption: 'Students order at the counter. The kitchen cooks. The tray carries the handoff. Each part has a job, and each boundary can fail.',
        after: 'Imagine a school lunch service.',
      },
    ],
    '2': [
      {
        src: 'ui/img/example-day02-book.jpg',
        alt: 'A neighbor hands a hardcover book to another neighbor at a front door.',
        tag: 'Borrowing a book',
        title: 'Borrowing a book from a neighbor',
        caption: 'One message is not enough. An ask, a hold, a pickup, and a receipt keep the loan from turning into bad luck.',
        after: 'Suppose you want to borrow a book from a neighbor.',
      },
    ],
    '3': [
      {
        src: 'ui/img/example-day03-map.jpg',
        alt: 'An open yellow-pages phone book and a landline telephone sit beside a folded road map with a highlighted route on a wooden desk.',
        tag: 'Phone book and road map',
        title: 'A phone book and a road map',
        caption: 'A phone book turns a name into a number. A road map shows the route between places. DNS and routing do these jobs for the network.',
        after: 'DNS is the phone book between names and addresses.',
      },
    ],
    '4': [
      {
        src: 'ui/img/example-day04-parcels.jpg',
        alt: 'Hands sort brown paper parcels tagged with large numbers 1, 2, 3, and 4 beside a clipboard checklist.',
        tag: 'Numbered parcels',
        title: 'Chunks are like numbered parcels',
        caption: 'Each parcel has a number. A receipt says which ones arrived. Early parcels wait on the shelf until the missing one comes.',
        after: 'Imagine a sender and a receiver.',
      },
    ],
    '6': [
      {
        src: 'ui/img/example-day06-recipe.jpg',
        alt: 'A blank recipe card in a wooden holder on a kitchen counter, beside a pot simmering on the stove and bowls of chopped vegetables.',
        tag: 'Recipe card and pot',
        title: 'A recipe and a cooking session',
        caption: 'The recipe card is the program. The cooking session is the process. Two cooks can follow the same recipe at the same time with separate bowls.',
        after: 'Think of a recipe and a cooking session.',
      },
    ],
    '9': [
      {
        src: 'ui/img/example-day09-textbook.jpg',
        alt: 'A finger points at an entry on the index pages at the back of an open textbook.',
        tag: 'Textbook index',
        title: 'The index at the back of a textbook',
        caption: 'An index helps you find a topic without reading every page. But someone had to build it. If you add pages, you must update it.',
        after: 'Think of a textbook.',
      },
    ],
  };
})();
