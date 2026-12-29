export interface HelpTopic {
  title: string
  intro: string
  sections: { heading: string; text: string }[]
}

/** Sample policies for the prototype. Replace with reviewed copy before launch. */
export const helpTopics: Record<string, HelpTopic> = {
  contact: {
    title: 'Contact us',
    intro: 'Questions about fit, orders or returns are welcome before you buy, not just after.',
    sections: [
      { heading: 'Email', text: 'A support inbox is not connected in this prototype. In production this is where the address and expected reply time would go.' },
      { heading: 'Asking about fit', text: 'Tell us the shoe, your usual size and one pair you already own that fits well. That comparison helps more than a measurement on its own.' },
      { heading: 'Asking about an order', text: 'Have the order reference ready. Demo orders are listed on the account page.' },
    ],
  },
  shipping: {
    title: 'Shipping',
    intro: 'Two speeds, one free threshold.',
    sections: [
      { heading: 'Standard, $12', text: 'Four to six working days. Free on orders of $150 or more.' },
      { heading: 'Express, $25', text: 'One to two working days.' },
      { heading: 'Delivery dates', text: 'Dates shown in the bag and at checkout are estimates that skip weekends. They do not account for public holidays.' },
    ],
  },
  returns: {
    title: 'Returns',
    intro: 'Thirty days to be sure. Try them on indoors first.',
    sections: [
      { heading: 'What we can take back', text: 'Unworn pairs in the original box, with every tag, lace and insert.' },
      { heading: 'How to send them', text: 'Start with the order reference, choose a reason, print the label and drop the box at a collection point. Returns are free.' },
      { heading: 'Refunds', text: 'Refunds go back to the original payment method within five working days of the box arriving.' },
      { heading: 'Wrong size?', text: 'Order the new size straight away and return the first pair. Popular sizes can sell out while a box is in the post.' },
    ],
  },
  about: {
    title: 'Wear them out',
    intro: 'SNKRS sells sneakers to people who plan to use them.',
    sections: [
      { heading: 'Not a vault', text: 'Sneakers became investments, and somewhere along the way people stopped walking in them. We would rather sell you a pair you replace than a pair you insure.' },
      { heading: 'How we choose', text: 'Shapes that have lasted, colours that have not been done to death, and materials that look better scuffed.' },
      { heading: 'How we show them', text: 'The shop is black, white and grey on purpose. Any colour you see here came off a shoe.' },
    ],
  },
  care: {
    title: 'Looking after your pair',
    intro: 'Worn is good. Ruined is avoidable.',
    sections: [
      { heading: 'Leather', text: 'Wipe with a damp cloth, dry away from radiators and stuff with paper to hold the shape.' },
      { heading: 'Suede', text: 'Let mud dry completely, then brush in one direction. Keep it away from water, and use a protector spray before the first wear.' },
      { heading: 'Knit and mesh', text: 'Take out the insoles and laces, then hand wash with mild soap and cool water. Avoid the washing machine, which softens glue.' },
      { heading: 'Canvas', text: 'Spot clean with a soft brush and soapy water. Rubber edges come up well with a pencil eraser.' },
    ],
  },
  privacy: {
    title: 'Privacy',
    intro: 'This prototype has no server and no analytics.',
    sections: [
      { heading: 'What is kept', text: 'Your bag, saved pairs, size, recent searches and demo orders are stored in this browser. Clearing site data removes them.' },
      { heading: 'What is not kept', text: 'Contact and address details typed at checkout are held only while that page is open. Newsletter addresses are checked and then discarded.' },
    ],
  },
  terms: {
    title: 'Terms',
    intro: 'SNKRS is a demonstration storefront, not a trading business.',
    sections: [
      { heading: 'Nothing is for sale', text: 'Demo orders do not create a contract, take payment or reserve stock.' },
      { heading: 'Sample data', text: 'Prices, stock, popularity, policies and reviews are illustrative. Size conversions are general and may differ from a brand’s own chart.' },
      { heading: 'Trademarks', text: 'Brand and product names belong to their owners, who do not endorse this site.' },
    ],
  },
}
