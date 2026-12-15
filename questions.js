export const ALL_QUESTIONS = [
  {
    id: 'q-001',
    category: 'Players',
    prompt: 'Name a player who has recorded 100 or more assists in a single NHL regular season.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid', 'McJesus'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'rare' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov', 'Kuch'], rarity: 'rare' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'legendary' }
    ],
    detail: 'Five players in NHL history have reached 100 assists in a single season.'
  },
  {
    id: 'q-002',
    category: 'Players',
    prompt: 'Name a player who has scored 60 or more goals in a single NHL regular season since 2000.',
    answers: [
      { value: 'Auston Matthews', aliases: ['Matthews', 'Papi'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid', 'McJesus'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi', 'Alexander Ovechkin'], rarity: 'uncommon' },
      { value: 'Steven Stamkos', aliases: ['Stamkos', 'Stammer'], rarity: 'rare' },
      { value: 'Corey Perry', aliases: ['Perry'], rarity: 'legendary' },
      { value: 'Pavel Bure', aliases: ['Bure', 'Russian Rocket'], rarity: 'legendary' }
    ],
    detail: 'Several modern stars have hit 60+, including Matthews (69 in 2023-24) and McDavid (64 in 2022-23).'
  },
  {
    id: 'q-003',
    category: 'Players',
    prompt: 'Name a player who has won the Hart Memorial Trophy as NHL regular-season MVP.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'uncommon' },
      { value: 'Sidney Crosby', aliases: ['Crosby', 'Sid the Kid'], rarity: 'uncommon' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon', 'Nate Dogg'], rarity: 'uncommon' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'rare' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'rare' },
      { value: 'Carey Price', aliases: ['Price'], rarity: 'rare' },
      { value: 'Corey Perry', aliases: ['Perry'], rarity: 'legendary' },
      { value: 'Jose Theodore', aliases: ['Theodore', 'Jose Theodore'], rarity: 'legendary' }
    ],
    detail: 'The Hart Trophy honors the player judged most valuable to his team in the regular season.'
  },
  {
    id: 'q-004',
    category: 'Players',
    prompt: 'Name a goaltender who has won the Vezina Trophy.',
    answers: [
      { value: 'Connor Hellebuyck', aliases: ['Hellebuyck'], rarity: 'common' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy', 'Vasy'], rarity: 'common' },
      { value: 'Igor Shesterkin', aliases: ['Shesterkin', 'Shesty'], rarity: 'uncommon' },
      { value: 'Sergei Bobrovsky', aliases: ['Bobrovsky', 'Bob'], rarity: 'uncommon' },
      { value: 'Martin Brodeur', aliases: ['Brodeur'], rarity: 'uncommon' },
      { value: 'Dominik Hasek', aliases: ['Hasek', 'Dominator'], rarity: 'rare' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'rare' },
      { value: 'Braden Holtby', aliases: ['Holtby'], rarity: 'rare' },
      { value: 'Linus Ullmark', aliases: ['Ullmark'], rarity: 'legendary' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'legendary' }
    ],
    detail: 'Awarded annually to the goaltender adjudged to be the best at his position.'
  },
  {
    id: 'q-005',
    category: 'Players',
    prompt: 'Name a defenseman who has won the Norris Trophy.',
    answers: [
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'common' },
      { value: 'Quinn Hughes', aliases: ['Hughes', 'Q Hughes'], rarity: 'common' },
      { value: 'Erik Karlsson', aliases: ['Karlsson', 'EK65'], rarity: 'uncommon' },
      { value: 'Roman Josi', aliases: ['Josi'], rarity: 'uncommon' },
      { value: 'Victor Hedman', aliases: ['Hedman'], rarity: 'uncommon' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom', 'Nicklas Lidstrom'], rarity: 'rare' },
      { value: 'Adam Fox', aliases: ['Fox'], rarity: 'rare' },
      { value: 'Duncan Keith', aliases: ['Keith'], rarity: 'rare' },
      { value: 'P.K. Subban', aliases: ['Subban', 'PK Subban'], rarity: 'legendary' },
      { value: 'Mark Giordano', aliases: ['Giordano'], rarity: 'legendary' }
    ],
    detail: 'The James Norris Memorial Trophy goes to the league’s top all-around defenseman.'
  },
  {
    id: 'q-006',
    category: 'Players',
    prompt: 'Name a player who has won the Calder Memorial Trophy as NHL Rookie of the Year.',
    answers: [
      { value: 'Connor Bedard', aliases: ['Bedard'], rarity: 'common' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane', 'Showtime'], rarity: 'uncommon' },
      { value: 'Elias Pettersson', aliases: ['Pettersson', 'EP40'], rarity: 'rare' },
      { value: 'Mathew Barzal', aliases: ['Barzal'], rarity: 'rare' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon'], rarity: 'rare' },
      { value: 'Evgeni Malkin', aliases: ['Malkin', 'Geno'], rarity: 'rare' },
      { value: 'Steve Mason', aliases: ['Mason'], rarity: 'legendary' },
      { value: 'Jeff Skinner', aliases: ['Skinner'], rarity: 'legendary' }
    ],
    detail: 'Awarded to the player selected as most proficient in his first year of NHL competition.'
  },
  {
    id: 'q-007',
    category: 'Players',
    prompt: 'Name a goaltender who has scored a goal in an NHL regular-season or playoff game.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur'], rarity: 'common' },
      { value: 'Ron Hextall', aliases: ['Hextall'], rarity: 'uncommon' },
      { value: 'Pekka Rinne', aliases: ['Rinne'], rarity: 'uncommon' },
      { value: 'Linus Ullmark', aliases: ['Ullmark'], rarity: 'rare' },
      { value: 'Filip Gustavsson', aliases: ['Gustavsson'], rarity: 'rare' },
      { value: 'Tristan Jarry', aliases: ['Jarry'], rarity: 'rare' },
      { value: 'Mike Smith', aliases: ['Smith'], rarity: 'rare' },
      { value: 'Jose Theodore', aliases: ['Theodore', 'Jose Theodore'], rarity: 'legendary' },
      { value: 'Billy Smith', aliases: ['Smith'], rarity: 'legendary' }
    ],
    detail: 'Goalie goals are famously rare and can come via direct shot or last touch before an own goal.'
  },
  {
    id: 'q-008',
    category: 'Players',
    prompt: 'Name a European-born player who has scored 500 or more NHL regular-season goals.',
    answers: [
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Jaromir Jagr', aliases: ['Jagr', 'Jaromir Jagr'], rarity: 'common' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'uncommon' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'uncommon' },
      { value: 'Teemu Selanne', aliases: ['Selanne', 'Teemu Selanne', 'Finnish Flash'], rarity: 'rare' },
      { value: 'Jari Kurri', aliases: ['Kurri'], rarity: 'rare' },
      { value: 'Mats Sundin', aliases: ['Sundin'], rarity: 'rare' },
      { value: 'Marian Hossa', aliases: ['Hossa', 'Marian Hossa'], rarity: 'rare' },
      { value: 'Anze Kopitar', aliases: ['Kopitar', 'Anze Kopitar'], rarity: 'rare' },
      { value: 'Ilya Kovalchuk', aliases: ['Kovalchuk'], rarity: 'legendary' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'legendary' },
      { value: 'Patrik Elias', aliases: ['Elias', 'Patrik Elias'], rarity: 'legendary' }
    ],
    detail: 'An elite club of international scorers who reached the 500-goal milestone.'
  },
  {
    id: 'q-009',
    category: 'Players',
    prompt: 'Name a player drafted 1st overall in the NHL Entry Draft since 2010.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Connor Bedard', aliases: ['Bedard'], rarity: 'common' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon'], rarity: 'uncommon' },
      { value: 'Jack Hughes', aliases: ['Hughes', 'J Hughes'], rarity: 'uncommon' },
      { value: 'Macklin Celebrini', aliases: ['Celebrini'], rarity: 'uncommon' },
      { value: 'Rasmus Dahlin', aliases: ['Dahlin'], rarity: 'rare' },
      { value: 'Nico Hischier', aliases: ['Hischier'], rarity: 'rare' },
      { value: 'Alexis Lafreniere', aliases: ['Lafreniere', 'Alexis Lafreniere'], rarity: 'rare' },
      { value: 'Taylor Hall', aliases: ['Hall'], rarity: 'rare' },
      { value: 'Aaron Ekblad', aliases: ['Ekblad'], rarity: 'rare' },
      { value: 'Ryan Nugent-Hopkins', aliases: ['Nugent-Hopkins', 'RNH'], rarity: 'legendary' },
      { value: 'Nail Yakupov', aliases: ['Yakupov'], rarity: 'legendary' },
      { value: 'Owen Power', aliases: ['Power'], rarity: 'legendary' },
      { value: 'Juraj Slafkovsky', aliases: ['Slafkovsky'], rarity: 'legendary' }
    ],
    detail: 'Every 1st-overall pick since 2010 carries huge expectations from day one.'
  },
  {
    id: 'q-010',
    category: 'Players',
    prompt: 'Name a player who has won the Conn Smythe Trophy as Playoff MVP.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Sam Bennett', aliases: ['Bennett'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'rare' },
      { value: 'Victor Hedman', aliases: ['Hedman'], rarity: 'rare' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy'], rarity: 'rare' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'rare' },
      { value: 'Ryan O’Reilly', aliases: ['Ryan OReilly', 'OReilly', 'O’Reilly'], rarity: 'legendary' },
      { value: 'Justin Williams', aliases: ['Williams', 'Mr. Game 7'], rarity: 'legendary' },
      { value: 'Jean-Sebastien Giguere', aliases: ['Giguere', 'JS Giguere'], rarity: 'legendary' }
    ],
    detail: 'The Conn Smythe is awarded to the most valuable player of the Stanley Cup Playoffs.'
  },
  {
    id: 'q-011',
    category: 'Players',
    prompt: 'Name a current captain of an NHL franchise.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Quinn Hughes', aliases: ['Hughes'], rarity: 'uncommon' },
      { value: 'Aleksander Barkov', aliases: ['Barkov'], rarity: 'uncommon' },
      { value: 'Roman Josi', aliases: ['Josi'], rarity: 'uncommon' },
      { value: 'Jordan Staal', aliases: ['Staal'], rarity: 'rare' },
      { value: 'Anze Kopitar', aliases: ['Kopitar'], rarity: 'rare' },
      { value: 'Jamie Benn', aliases: ['Benn'], rarity: 'rare' },
      { value: 'Brady Tkachuk', aliases: ['Tkachuk'], rarity: 'rare' },
      { value: 'Dylan Larkin', aliases: ['Larkin'], rarity: 'rare' },
      { value: 'Nick Suzuki', aliases: ['Suzuki'], rarity: 'rare' },
      { value: 'Rasmus Dahlin', aliases: ['Dahlin'], rarity: 'legendary' },
      { value: 'Boone Jenner', aliases: ['Jenner'], rarity: 'legendary' },
      { value: 'Jared Spurgeon', aliases: ['Spurgeon'], rarity: 'legendary' }
    ],
    detail: 'Wearing the "C" means leading the room on and off the ice all season.'
  },
  {
    id: 'q-012',
    category: 'Players',
    prompt: 'Name a player who has won the Art Ross Trophy as regular-season points leader.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'rare' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'rare' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'rare' },
      { value: 'Jamie Benn', aliases: ['Benn'], rarity: 'legendary' },
      { value: 'Martin St. Louis', aliases: ['Martin St Louis', 'St Louis', 'St. Louis'], rarity: 'legendary' },
      { value: 'Joe Thornton', aliases: ['Thornton', 'Jumbo Joe'], rarity: 'legendary' }
    ],
    detail: 'The Art Ross Trophy goes to the NHL player with the most total points (goals + assists) in the regular season.'
  },
  {
    id: 'q-013',
    category: 'Players',
    prompt: 'Name a player who has won the Maurice "Rocket" Richard Trophy as regular-season goal leader.',
    answers: [
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'rare' },
      { value: 'Steven Stamkos', aliases: ['Stamkos'], rarity: 'rare' },
      { value: 'Corey Perry', aliases: ['Perry'], rarity: 'rare' },
      { value: 'David Pastrnak', aliases: ['Pastrnak', 'Pasta'], rarity: 'rare' },
      { value: 'Jarome Iginla', aliases: ['Iginla'], rarity: 'legendary' },
      { value: 'Rick Nash', aliases: ['Nash'], rarity: 'legendary' },
      { value: 'Milan Hejduk', aliases: ['Hejduk'], rarity: 'legendary' },
      { value: 'Jonathan Cheechoo', aliases: ['Cheechoo'], rarity: 'legendary' }
    ],
    detail: 'Awarded each season since 1998–99 to the NHL’s top regular-season goal scorer.'
  },
  {
    id: 'q-014',
    category: 'Players',
    prompt: 'Name a player who has won the Frank J. Selke Trophy as best defensive forward.',
    answers: [
      { value: 'Aleksander Barkov', aliases: ['Barkov'], rarity: 'common' },
      { value: 'Patrice Bergeron', aliases: ['Bergeron'], rarity: 'uncommon' },
      { value: 'Anze Kopitar', aliases: ['Kopitar'], rarity: 'uncommon' },
      { value: 'Ryan O’Reilly', aliases: ['Ryan OReilly', 'OReilly', 'O’Reilly'], rarity: 'rare' },
      { value: 'Jonathan Toews', aliases: ['Toews'], rarity: 'rare' },
      { value: 'Pavel Datsyuk', aliases: ['Datsyuk', 'Magic Man'], rarity: 'rare' },
      { value: 'Jordan Staal', aliases: ['Staal'], rarity: 'legendary' },
      { value: 'John Madden', aliases: ['Madden'], rarity: 'legendary' },
      { value: 'Guy Carbonneau', aliases: ['Carbonneau'], rarity: 'legendary' }
    ],
    detail: 'The Selke Trophy recognizes forwards who excel in the defensive aspect of the game.'
  },
  {
    id: 'q-015',
    category: 'Teams',
    prompt: 'Name one of the Original Six NHL franchises.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'uncommon' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers', 'Rangers NY'], rarity: 'rare' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'rare' }
    ],
    detail: 'Boston, Chicago, Detroit, Montreal, New York Rangers, and Toronto formed the Original Six.'
  },
  {
    id: 'q-016',
    category: 'Teams',
    prompt: 'Name a franchise that has won the Stanley Cup since 2015.',
    answers: [
      { value: 'Florida Panthers', aliases: ['Panthers', 'Cats', 'Florida'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay', 'Tampa'], rarity: 'common' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'uncommon' },
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas', 'Knights'], rarity: 'uncommon' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'rare' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'rare' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'rare' }
    ],
    detail: 'Florida captured back-to-back Stanley Cups in 2024 and 2025, joining the recent champions.'
  },
  {
    id: 'q-017',
    category: 'Teams',
    prompt: 'Name a Canadian NHL franchise.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'uncommon' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'uncommon' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' },
      { value: 'Calgary Flames', aliases: ['Flames', 'Calgary'], rarity: 'rare' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Sens', 'Ottawa'], rarity: 'rare' }
    ],
    detail: 'Seven NHL teams are based in Canada: Vancouver, Calgary, Edmonton, Winnipeg, Toronto, Ottawa, and Montreal.'
  },
  {
    id: 'q-018',
    category: 'Teams',
    prompt: 'Name an NHL team that has played in a Stanley Cup Final without winning a championship.',
    answers: [
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'common' },
      { value: 'Buffalo Sabres', aliases: ['Sabres', 'Buffalo'], rarity: 'uncommon' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Sens', 'Ottawa'], rarity: 'uncommon' },
      { value: 'Nashville Predators', aliases: ['Predators', 'Preds', 'Nashville'], rarity: 'rare' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg', 'Atlanta Thrashers'], rarity: 'rare' },
      { value: 'San Jose Sharks', aliases: ['Sharks', 'San Jose'], rarity: 'rare' },
      { value: 'Arizona Coyotes', aliases: ['Coyotes', 'Yotes', 'Phoenix Coyotes'], rarity: 'legendary' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'legendary' }
    ],
    detail: 'Several franchises have reached the Final and come up short—including Florida before winning in 2024 and 2025.'
  },
  {
    id: 'q-019',
    category: 'Teams',
    prompt: 'Name a team from the former WHA that joined the NHL in 1979.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Quebec Nordiques', aliases: ['Nordiques', 'Quebec'], rarity: 'uncommon' },
      { value: 'Hartford Whalers', aliases: ['Whalers', 'Hartford'], rarity: 'rare' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' }
    ],
    detail: 'Four WHA franchises merged into the NHL in 1979: Edmonton, Quebec, Hartford, and Winnipeg.'
  },
  {
    id: 'q-020',
    category: 'Teams',
    prompt: 'Name an NHL expansion franchise that joined the league since 2017.',
    answers: [
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas', 'Knights'], rarity: 'common' },
      { value: 'Seattle Kraken', aliases: ['Kraken', 'Seattle'], rarity: 'uncommon' }
    ],
    detail: 'Vegas entered in 2017–18 and Seattle began play in 2021–22 (while Utah debuted via relocation in 2024–25).'
  },
  {
    id: 'q-021',
    category: 'Teams',
    prompt: 'Name a team in the NHL’s Atlantic Division.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'common' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'uncommon' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'uncommon' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'rare' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Sens', 'Ottawa'], rarity: 'rare' },
      { value: 'Buffalo Sabres', aliases: ['Sabres', 'Buffalo'], rarity: 'rare' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'rare' }
    ],
    detail: 'Eight teams compete in the Atlantic Division: BOS, BUF, DET, FLA, MTL, OTT, TBL, and TOR.'
  },
  {
    id: 'q-022',
    category: 'Teams',
    prompt: 'Name a team in the NHL’s Metropolitan Division.',
    answers: [
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'common' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'uncommon' },
      { value: 'New Jersey Devils', aliases: ['Devils', 'NJ Devils', 'New Jersey'], rarity: 'uncommon' },
      { value: 'New York Islanders', aliases: ['Islanders', 'NY Islanders', 'Isles'], rarity: 'rare' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'rare' },
      { value: 'Philadelphia Flyers', aliases: ['Flyers', 'Philadelphia', 'Philly'], rarity: 'rare' },
      { value: 'Columbus Blue Jackets', aliases: ['Blue Jackets', 'Jackets', 'Columbus'], rarity: 'rare' }
    ],
    detail: 'Eight teams play in the Metropolitan Division: CAR, CBJ, NJD, NYI, NYR, PHI, PIT, and WSH.'
  },
  {
    id: 'q-023',
    category: 'Teams',
    prompt: 'Name a team in the NHL’s Central Division.',
    answers: [
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'common' },
      { value: 'Dallas Stars', aliases: ['Stars', 'Dallas'], rarity: 'uncommon' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'uncommon' },
      { value: 'Utah Mammoth', aliases: ['Utah', 'Mammoth', 'Utah Hockey Club'], rarity: 'uncommon' },
      { value: 'Minnesota Wild', aliases: ['Wild', 'Minnesota'], rarity: 'rare' },
      { value: 'Nashville Predators', aliases: ['Predators', 'Preds', 'Nashville'], rarity: 'rare' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'rare' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'rare' }
    ],
    detail: 'Eight teams compete in the Central Division, including Utah in Salt Lake City.'
  },
  {
    id: 'q-024',
    category: 'Teams',
    prompt: 'Name a team in the NHL’s Pacific Division.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas', 'Knights'], rarity: 'common' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'uncommon' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings', 'Los Angeles'], rarity: 'uncommon' },
      { value: 'Calgary Flames', aliases: ['Flames', 'Calgary'], rarity: 'rare' },
      { value: 'Seattle Kraken', aliases: ['Kraken', 'Seattle'], rarity: 'rare' },
      { value: 'San Jose Sharks', aliases: ['Sharks', 'San Jose'], rarity: 'rare' },
      { value: 'Anaheim Ducks', aliases: ['Ducks', 'Anaheim'], rarity: 'rare' }
    ],
    detail: 'Eight teams make up the Pacific Division along the West Coast and Western Canada.'
  },
  {
    id: 'q-025',
    category: 'Teams',
    prompt: 'Name a New York–area NHL team.',
    answers: [
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'common' },
      { value: 'New York Islanders', aliases: ['Islanders', 'NY Islanders', 'Isles'], rarity: 'uncommon' },
      { value: 'New Jersey Devils', aliases: ['Devils', 'NJ Devils', 'New Jersey'], rarity: 'rare' }
    ],
    detail: 'Rangers, Islanders, and Devils all represent the greater New York metro hockey market.'
  },
  {
    id: 'q-026',
    category: 'Teams',
    prompt: 'Name a California NHL franchise.',
    answers: [
      { value: 'San Jose Sharks', aliases: ['Sharks', 'San Jose'], rarity: 'uncommon' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings', 'Los Angeles'], rarity: 'uncommon' },
      { value: 'Anaheim Ducks', aliases: ['Ducks', 'Anaheim', 'Mighty Ducks'], rarity: 'rare' }
    ],
    detail: 'California is home to three NHL franchises: Anaheim, Los Angeles, and San Jose.'
  },
  {
    id: 'q-027',
    category: 'Teams',
    prompt: 'Name a Florida NHL franchise.',
    answers: [
      { value: 'Florida Panthers', aliases: ['Panthers', 'Cats', 'Florida'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay', 'Tampa'], rarity: 'common' }
    ],
    detail: 'The Panthers and Lightning have combined for multiple Stanley Cup titles in recent years.'
  },
  {
    id: 'q-028',
    category: 'History',
    prompt: 'Name a host city or venue of the NHL Winter Classic.',
    answers: [
      { value: 'Buffalo', aliases: ['Ralph Wilson Stadium', 'Highmark Stadium'], rarity: 'uncommon' },
      { value: 'Chicago', aliases: ['Wrigley Field', 'Soldier Field'], rarity: 'uncommon' },
      { value: 'Boston', aliases: ['Fenway Park', 'Gillette Stadium'], rarity: 'rare' },
      { value: 'Pittsburgh', aliases: ['Heinz Field', 'Acrisure Stadium'], rarity: 'rare' },
      { value: 'Seattle', aliases: ['T-Mobile Park'], rarity: 'rare' },
      { value: 'Dallas', aliases: ['Cotton Bowl'], rarity: 'legendary' },
      { value: 'Minneapolis', aliases: ['Target Field'], rarity: 'legendary' }
    ],
    detail: 'The Winter Classic debuted on New Year’s Day 2008 in Orchard Park/Buffalo.'
  },
  {
    id: 'q-029',
    category: 'History',
    prompt: 'Name a city that has hosted the NHL All-Star Game in the 2020s.',
    answers: [
      { value: 'Toronto', aliases: ['Scotiabank Arena'], rarity: 'uncommon' },
      { value: 'Sunrise', aliases: ['Florida', 'Amerant Bank Arena', 'FLA Live Arena'], rarity: 'rare' },
      { value: 'Las Vegas', aliases: ['Vegas', 'T-Mobile Arena'], rarity: 'rare' },
      { value: 'St. Louis', aliases: ['St Louis', 'Enterprise Center'], rarity: 'legendary' }
    ],
    detail: 'The NHL All-Star showcase rotates through host cities across North America.'
  },
  {
    id: 'q-030',
    category: 'History',
    prompt: 'Name a defunct NHL franchise from before 1980.',
    answers: [
      { value: 'Montreal Maroons', aliases: ['Maroons'], rarity: 'uncommon' },
      { value: 'Ottawa Senators (original)', aliases: ['Original Ottawa Senators', 'Ottawa Senators'], rarity: 'rare' },
      { value: 'California Golden Seals', aliases: ['Golden Seals', 'Oakland Seals'], rarity: 'rare' },
      { value: 'Cleveland Barons', aliases: ['Barons'], rarity: 'legendary' },
      { value: 'Brooklyn Americans', aliases: ['Americans', 'New York Americans'], rarity: 'legendary' }
    ],
    detail: 'Early NHL history includes several classic clubs that folded or merged decades ago.'
  },
  {
    id: 'q-031',
    category: 'History',
    prompt: 'Name a team that has won at least three consecutive Stanley Cups.',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'New York Islanders', aliases: ['Islanders', 'NY Islanders', 'Isles'], rarity: 'uncommon' },
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'rare' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'legendary' }
    ],
    detail: 'Montreal and the Islanders both had dynasties with four straight championships.'
  },
  {
    id: 'q-032',
    category: 'History',
    prompt: 'Name an NHL franchise that relocated to a new city in the modern era (since 1990).',
    answers: [
      { value: 'Quebec Nordiques', aliases: ['Nordiques', 'Quebec'], rarity: 'uncommon' },
      { value: 'Arizona Coyotes', aliases: ['Coyotes', 'Phoenix Coyotes', 'Utah'], rarity: 'uncommon' },
      { value: 'Hartford Whalers', aliases: ['Whalers', 'Hartford'], rarity: 'rare' },
      { value: 'Winnipeg Jets (original)', aliases: ['Original Winnipeg Jets', 'Winnipeg Jets', 'Arizona Coyotes'], rarity: 'rare' },
      { value: 'Atlanta Thrashers', aliases: ['Thrashers', 'Atlanta'], rarity: 'rare' },
      { value: 'Minnesota North Stars', aliases: ['North Stars'], rarity: 'rare' }
    ],
    detail: 'Relocations have reshaped the NHL map from Quebec and Hartford to Atlanta and Utah.'
  },
  {
    id: 'q-033',
    category: 'History',
    prompt: 'Name a player who has scored 5 goals in a single NHL game.',
    answers: [
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'uncommon' },
      { value: 'Maurice Richard', aliases: ['Richard', 'Rocket Richard'], rarity: 'rare' },
      { value: 'Mika Zibanejad', aliases: ['Zibanejad'], rarity: 'rare' },
      { value: 'Patrik Laine', aliases: ['Laine'], rarity: 'rare' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'legendary' },
      { value: 'Joe Malone', aliases: ['Malone'], rarity: 'legendary' },
      { value: 'Darryl Sittler', aliases: ['Sittler'], rarity: 'legendary' }
    ],
    detail: 'Scoring five goals in one NHL game is an all-time landmark performance.'
  },
  {
    id: 'q-034',
    category: 'History',
    prompt: 'Name a player who recorded 100+ points in a season before turning 20.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Dale Hawerchuk', aliases: ['Hawerchuk'], rarity: 'legendary' },
      { value: 'Jimmy Carson', aliases: ['Carson'], rarity: 'legendary' },
      { value: 'Sylvain Turgeon', aliases: ['Turgeon'], rarity: 'legendary' }
    ],
    detail: 'Teenage 100-point NHL seasons are among the rarest feats in hockey.'
  },
  {
    id: 'q-035',
    category: 'History',
    prompt: 'Name a goaltender who has recorded a shutout in a Stanley Cup Final game.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur'], rarity: 'uncommon' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'uncommon' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy'], rarity: 'rare' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'rare' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'rare' },
      { value: 'Sergei Bobrovsky', aliases: ['Bobrovsky'], rarity: 'rare' },
      { value: 'Braden Holtby', aliases: ['Holtby'], rarity: 'legendary' },
      { value: 'Cam Ward', aliases: ['Ward'], rarity: 'legendary' }
    ],
    detail: 'Shutting out an opponent on hockey’s biggest stage takes nerves of steel.'
  },
  {
    id: 'q-036',
    category: 'Trophies',
    prompt: 'Name an annual NHL trophy awarded for regular-season excellence.',
    answers: [
      { value: 'Hart Memorial Trophy', aliases: ['Hart Trophy', 'Hart'], rarity: 'common' },
      { value: 'Art Ross Trophy', aliases: ['Art Ross', 'Ross Trophy'], rarity: 'common' },
      { value: 'Maurice Richard Trophy', aliases: ['Rocket Richard', 'Maurice Richard', 'Richard Trophy'], rarity: 'uncommon' },
      { value: 'Vezina Trophy', aliases: ['Vezina'], rarity: 'uncommon' },
      { value: 'James Norris Memorial Trophy', aliases: ['Norris Trophy', 'Norris'], rarity: 'uncommon' },
      { value: 'Calder Memorial Trophy', aliases: ['Calder Trophy', 'Calder'], rarity: 'rare' },
      { value: 'Frank J. Selke Trophy', aliases: ['Selke Trophy', 'Selke'], rarity: 'rare' },
      { value: 'Lady Byng Memorial Trophy', aliases: ['Lady Byng', 'Byng'], rarity: 'rare' },
      { value: 'Ted Lindsay Award', aliases: ['Ted Lindsay', 'Lindsay'], rarity: 'rare' },
      { value: 'Jack Adams Award', aliases: ['Jack Adams'], rarity: 'legendary' },
      { value: 'Bill Masterton Memorial Trophy', aliases: ['Bill Masterton', 'Masterton'], rarity: 'legendary' }
    ],
    detail: 'Individual awards recognize top performers, rookies, defense, leadership, and coaching.'
  },
  {
    id: 'q-037',
    category: 'Trophies',
    prompt: 'Name a team or playoff trophy in the NHL.',
    answers: [
      { value: 'Stanley Cup', aliases: ['The Cup'], rarity: 'common' },
      { value: 'Conn Smythe Trophy', aliases: ['Conn Smythe'], rarity: 'uncommon' },
      { value: 'Presidents’ Trophy', aliases: ['Presidents Trophy', 'Presidents’', 'President Trophy'], rarity: 'rare' },
      { value: 'Prince of Wales Trophy', aliases: ['Wales Trophy', 'Prince of Wales'], rarity: 'legendary' },
      { value: 'Clarence S. Campbell Bowl', aliases: ['Campbell Bowl', 'Clarence Campbell'], rarity: 'legendary' }
    ],
    detail: 'From the Presidents’ Trophy for top regular-season record to the Stanley Cup at the finish.'
  },
  {
    id: 'q-038',
    category: 'Trophies',
    prompt: 'Name a player who has won the Ted Lindsay Award (formerly Lester B. Pearson).',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'uncommon' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'rare' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon'], rarity: 'rare' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'rare' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'rare' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'rare' },
      { value: 'Artemi Panarin', aliases: ['Panarin', 'Breadman'], rarity: 'legendary' },
      { value: 'Jamie Benn', aliases: ['Benn'], rarity: 'legendary' }
    ],
    detail: 'Voted on by fellow NHLPA members as the most outstanding player in the regular season.'
  },
  {
    id: 'q-039',
    category: 'Trophies',
    prompt: 'Name a player who has won the Lady Byng Memorial Trophy for sportsmanship and skill.',
    answers: [
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'uncommon' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'uncommon' },
      { value: 'Pavel Datsyuk', aliases: ['Datsyuk'], rarity: 'rare' },
      { value: 'Martin St. Louis', aliases: ['Martin St Louis', 'St Louis', 'St. Louis'], rarity: 'rare' },
      { value: 'Anze Kopitar', aliases: ['Kopitar'], rarity: 'rare' },
      { value: 'Aleksander Barkov', aliases: ['Barkov'], rarity: 'rare' },
      { value: 'Jaccob Slavin', aliases: ['Slavin'], rarity: 'legendary' },
      { value: 'Ryan O’Reilly', aliases: ['Ryan OReilly', 'OReilly'], rarity: 'legendary' }
    ],
    detail: 'Combines a high standard of playing ability with gentlemanly conduct.'
  },
  {
    id: 'q-040',
    category: 'Players',
    prompt: 'Name a Swedish player who has starred in the NHL.',
    answers: [
      { value: 'William Nylander', aliases: ['Nylander', 'Willy'], rarity: 'common' },
      { value: 'Erik Karlsson', aliases: ['Karlsson'], rarity: 'common' },
      { value: 'Elias Pettersson', aliases: ['Pettersson'], rarity: 'uncommon' },
      { value: 'Rasmus Dahlin', aliases: ['Dahlin'], rarity: 'uncommon' },
      { value: 'Victor Hedman', aliases: ['Hedman'], rarity: 'uncommon' },
      { value: 'Filip Forsberg', aliases: ['Forsberg'], rarity: 'rare' },
      { value: 'Henrik Lundqvist', aliases: ['Lundqvist', 'King Henrik'], rarity: 'rare' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom'], rarity: 'rare' },
      { value: 'Peter Forsberg', aliases: ['Peter Forsberg', 'Foppa'], rarity: 'rare' },
      { value: 'Mika Zibanejad', aliases: ['Zibanejad'], rarity: 'rare' },
      { value: 'Lucas Raymond', aliases: ['Raymond'], rarity: 'legendary' },
      { value: 'Jesper Bratt', aliases: ['Bratt'], rarity: 'legendary' }
    ],
    detail: 'Sweden has produced generational NHL forwards, defensemen, and goalies for decades.'
  },
  {
    id: 'q-041',
    category: 'Players',
    prompt: 'Name a Finnish player who has starred in the NHL.',
    answers: [
      { value: 'Aleksander Barkov', aliases: ['Barkov'], rarity: 'common' },
      { value: 'Mikko Rantanen', aliases: ['Rantanen', 'Moose'], rarity: 'common' },
      { value: 'Sebastian Aho', aliases: ['Aho'], rarity: 'uncommon' },
      { value: 'Roope Hintz', aliases: ['Hintz'], rarity: 'rare' },
      { value: 'Miro Heiskanen', aliases: ['Heiskanen'], rarity: 'rare' },
      { value: 'Juuse Saros', aliases: ['Saros'], rarity: 'rare' },
      { value: 'Teemu Selanne', aliases: ['Selanne', 'Teemu Selanne'], rarity: 'rare' },
      { value: 'Patrik Laine', aliases: ['Laine'], rarity: 'rare' },
      { value: 'Anton Lundell', aliases: ['Lundell'], rarity: 'legendary' },
      { value: 'Artturi Lehkonen', aliases: ['Lehkonen'], rarity: 'legendary' }
    ],
    detail: 'Finland’s two-way forwards, blue-liners, and netminders are staples across the league.'
  },
  {
    id: 'q-042',
    category: 'Players',
    prompt: 'Name a German or Swiss player who has starred in the NHL.',
    answers: [
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'common' },
      { value: 'Roman Josi', aliases: ['Josi'], rarity: 'common' },
      { value: 'Nico Hischier', aliases: ['Hischier'], rarity: 'uncommon' },
      { value: 'Tim Stutzle', aliases: ['Stutzle', 'Tim Stützle'], rarity: 'uncommon' },
      { value: 'Kevin Fiala', aliases: ['Fiala'], rarity: 'rare' },
      { value: 'Timo Meier', aliases: ['Meier'], rarity: 'rare' },
      { value: 'JJ Peterka', aliases: ['Peterka', 'JJ Peterka'], rarity: 'legendary' },
      { value: 'Nino Niederreiter', aliases: ['Niederreiter'], rarity: 'legendary' }
    ],
    detail: 'Both Germany and Switzerland have produced top-line NHL stars and captains.'
  },
  {
    id: 'q-043',
    category: 'Players',
    prompt: 'Name an American-born player who has scored 40+ goals in an NHL season.',
    answers: [
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Jason Robertson', aliases: ['Robertson', 'Robo'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Jack Eichel', aliases: ['Eichel'], rarity: 'rare' },
      { value: 'Tage Thompson', aliases: ['Thompson'], rarity: 'rare' },
      { value: 'Cole Caufield', aliases: ['Caufield'], rarity: 'rare' },
      { value: 'Brady Tkachuk', aliases: ['Tkachuk'], rarity: 'rare' },
      { value: 'Jake Guentzel', aliases: ['Guentzel'], rarity: 'rare' },
      { value: 'Kyle Connor', aliases: ['Connor'], rarity: 'rare' },
      { value: 'Joe Pavelski', aliases: ['Pavelski'], rarity: 'legendary' },
      { value: 'Phil Kessel', aliases: ['Kessel', 'The Phil'], rarity: 'legendary' }
    ],
    detail: 'American scorers have become a major force at the top of the NHL goal charts.'
  },
  {
    id: 'q-044',
    category: 'Players',
    prompt: 'Name a player who has won a Stanley Cup with two or more different NHL franchises.',
    answers: [
      { value: 'Mark Messier', aliases: ['Messier'], rarity: 'uncommon' },
      { value: 'Patrick Maroon', aliases: ['Maroon', 'Big Rig'], rarity: 'rare' },
      { value: 'Phil Kessel', aliases: ['Kessel'], rarity: 'rare' },
      { value: 'Marian Hossa', aliases: ['Hossa'], rarity: 'rare' },
      { value: 'Corey Perry', aliases: ['Perry'], rarity: 'legendary' },
      { value: 'Scott Niedermayer', aliases: ['Niedermayer'], rarity: 'legendary' },
      { value: 'Joe Nieuwendyk', aliases: ['Nieuwendyk'], rarity: 'legendary' }
    ],
    detail: 'Winning the Cup with multiple clubs shows adaptability across different rosters and eras.'
  },
  {
    id: 'q-045',
    category: 'Teams',
    prompt: 'Name an NHL franchise that wears blue and white as primary colors.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'common' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'uncommon' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' },
      { value: 'Columbus Blue Jackets', aliases: ['Blue Jackets', 'Columbus'], rarity: 'rare' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'rare' }
    ],
    detail: 'Blue-and-white palettes are classics across both conferences.'
  },
  {
    id: 'q-046',
    category: 'Teams',
    prompt: 'Name an NHL franchise that wears red and black (or red/white/black) prominently.',
    answers: [
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'common' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'common' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'uncommon' },
      { value: 'Calgary Flames', aliases: ['Flames', 'Calgary'], rarity: 'uncommon' },
      { value: 'New Jersey Devils', aliases: ['Devils', 'New Jersey'], rarity: 'rare' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Ottawa'], rarity: 'rare' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'rare' }
    ],
    detail: 'Bold red-and-black sweater combinations stand out right away on the ice.'
  },
  {
    id: 'q-047',
    category: 'History',
    prompt: 'Name a player who has scored an overtime goal in a Game 7 of the Stanley Cup Playoffs.',
    answers: [
      { value: 'Patrice Bergeron', aliases: ['Bergeron'], rarity: 'rare' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'rare' },
      { value: 'Joel Edmundson', aliases: ['Edmundson'], rarity: 'legendary' },
      { value: 'Stephane Matteau', aliases: ['Matteau'], rarity: 'legendary' },
      { value: 'Brad Richards', aliases: ['Richards'], rarity: 'legendary' }
    ],
    detail: 'Game 7 overtime winners are instant playoff folklore.'
  },
  {
    id: 'q-048',
    category: 'History',
    prompt: 'Name a goaltender with 400 or more NHL regular-season wins.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur'], rarity: 'common' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'uncommon' },
      { value: 'Marc-Andre Fleury', aliases: ['Fleury', 'Flower', 'Marc-Andre Fleury'], rarity: 'uncommon' },
      { value: 'Henrik Lundqvist', aliases: ['Lundqvist'], rarity: 'rare' },
      { value: 'Roberto Luongo', aliases: ['Luongo', 'Bobby Lu'], rarity: 'rare' },
      { value: 'Ed Belfour', aliases: ['Belfour', 'Eddie the Eagle'], rarity: 'rare' },
      { value: 'Curtis Joseph', aliases: ['Joseph', 'Cujo'], rarity: 'legendary' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'legendary' }
    ],
    detail: 'Reaching 400 NHL wins requires elite longevity and consistent netminding.'
  },
  {
    id: 'q-049',
    category: 'Players',
    prompt: 'Name a defenseman who has scored 30 or more goals in a single NHL season.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'uncommon' },
      { value: 'Paul Coffey', aliases: ['Coffey'], rarity: 'rare' },
      { value: 'Mike Green', aliases: ['Green'], rarity: 'rare' },
      { value: 'Brent Burns', aliases: ['Burns', 'Burnzie'], rarity: 'rare' },
      { value: 'Denis Potvin', aliases: ['Potvin'], rarity: 'legendary' },
      { value: 'Doug Hamilton', aliases: ['Dougie Hamilton', 'Hamilton'], rarity: 'legendary' }
    ],
    detail: 'Thirty-goal seasons from the blue line are rare feats in NHL history.'
  },
  {
    id: 'q-050',
    category: 'Teams',
    prompt: 'Name a city in the NHL that has two active franchises in the metro area.',
    answers: [
      { value: 'New York', aliases: ['NYC', 'New York City', 'Rangers', 'Islanders'], rarity: 'uncommon' }
    ],
    detail: 'The New York metro area is home to the Rangers and Islanders (with New Jersey right across the river).'
  },
  {
    id: 'q-051',
    category: 'History',
    prompt: 'Name a player who has won the Stanley Cup as both a player and a head coach or GM.',
    answers: [
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Steve Yzerman', aliases: ['Yzerman', 'Stevie Y'], rarity: 'rare' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'rare' },
      { value: 'Toe Blake', aliases: ['Blake'], rarity: 'legendary' },
      { value: 'Craig MacTavish', aliases: ['MacTavish'], rarity: 'legendary' }
    ],
    detail: 'Winning the Cup in multiple capacities cements a player’s legacy in the game.'
  },
  {
    id: 'q-052',
    category: 'Players',
    prompt: 'Name a player who has won the Conn Smythe Trophy as a goaltender.',
    answers: [
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'uncommon' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy'], rarity: 'uncommon' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'rare' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'rare' },
      { value: 'Sergei Bobrovsky', aliases: ['Bobrovsky'], rarity: 'rare' },
      { value: 'Cam Ward', aliases: ['Ward'], rarity: 'legendary' },
      { value: 'Jean-Sebastien Giguere', aliases: ['Giguere'], rarity: 'legendary' }
    ],
    detail: 'Goalies who steal playoff series can claim the Conn Smythe as playoff MVP.'
  },
  {
    id: 'q-053',
    category: 'Teams',
    prompt: 'Name an NHL team that has never won the Stanley Cup.',
    answers: [
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'common' },
      { value: 'Buffalo Sabres', aliases: ['Sabres', 'Buffalo'], rarity: 'uncommon' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Sens', 'Ottawa'], rarity: 'uncommon' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' },
      { value: 'Nashville Predators', aliases: ['Predators', 'Preds', 'Nashville'], rarity: 'rare' },
      { value: 'San Jose Sharks', aliases: ['Sharks', 'San Jose'], rarity: 'rare' },
      { value: 'Minnesota Wild', aliases: ['Wild', 'Minnesota'], rarity: 'rare' },
      { value: 'Columbus Blue Jackets', aliases: ['Blue Jackets', 'Columbus'], rarity: 'rare' },
      { value: 'Seattle Kraken', aliases: ['Kraken', 'Seattle'], rarity: 'legendary' },
      { value: 'Utah Mammoth', aliases: ['Utah', 'Mammoth'], rarity: 'legendary' }
    ],
    detail: 'Chasing that first Stanley Cup is what drives rebuilds and deadline pushes every spring.'
  },
  {
    id: 'q-054',
    category: 'History',
    prompt: 'Name a player who recorded 1,500 or more NHL career points.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Mark Messier', aliases: ['Messier'], rarity: 'rare' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'rare' },
      { value: 'Steve Yzerman', aliases: ['Yzerman'], rarity: 'rare' },
      { value: 'Marcel Dionne', aliases: ['Dionne'], rarity: 'legendary' },
      { value: 'Ron Francis', aliases: ['Francis'], rarity: 'legendary' }
    ],
    detail: '1,500 career points is a hallmark of sustained elite production.'
  },
  {
    id: 'q-055',
    category: 'Players',
    prompt: 'Name a player who has won multiple Stanley Cups in the salary-cap era (since 2005–06).',
    answers: [
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'uncommon' },
      { value: 'Kris Letang', aliases: ['Letang'], rarity: 'rare' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'rare' },
      { value: 'Victor Hedman', aliases: ['Hedman'], rarity: 'rare' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy'], rarity: 'rare' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Jonathan Toews', aliases: ['Toews'], rarity: 'rare' },
      { value: 'Duncan Keith', aliases: ['Keith'], rarity: 'rare' },
      { value: 'Aleksander Barkov', aliases: ['Barkov'], rarity: 'uncommon' },
      { value: 'Sam Bennett', aliases: ['Bennett'], rarity: 'rare' },
      { value: 'Carter Verhaeghe', aliases: ['Verhaeghe'], rarity: 'legendary' }
    ],
    detail: 'Winning back-to-back or multiple Cups under the salary cap takes deep rosters and timely depth.'
  },
  {
    id: 'q-056',
    category: 'Teams',
    prompt: 'Name an NHL team from Texas.',
    answers: [
      { value: 'Dallas Stars', aliases: ['Stars', 'Dallas'], rarity: 'common' }
    ],
    detail: 'The Dallas Stars represent Texas in the NHL’s Central Division.'
  },
  {
    id: 'q-057',
    category: 'Teams',
    prompt: 'Name an NHL team from Pennsylvania.',
    answers: [
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Philadelphia Flyers', aliases: ['Flyers', 'Philadelphia', 'Philly'], rarity: 'uncommon' }
    ],
    detail: 'Pittsburgh and Philadelphia are two historic Pennsylvania NHL franchises.'
  },
  {
    id: 'q-058',
    category: 'Teams',
    prompt: 'Name an NHL team from Alberta.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Calgary Flames', aliases: ['Flames', 'Calgary'], rarity: 'uncommon' }
    ],
    detail: 'Edmonton and Calgary face off in the heated Battle of Alberta.'
  },
  {
    id: 'q-059',
    category: 'Players',
    prompt: 'Name a player who has won the Jack Adams Award as NHL Coach of the Year.',
    answers: [
      { value: 'Jon Cooper', aliases: ['Cooper', 'Coop'], rarity: 'uncommon' },
      { value: 'John Tortorella', aliases: ['Tortorella', 'Torts'], rarity: 'uncommon' },
      { value: 'Barry Trotz', aliases: ['Trotz'], rarity: 'rare' },
      { value: 'Rod Brind’Amour', aliases: ['Rod BrindAmour', 'BrindAmour', 'Brind’Amour'], rarity: 'rare' },
      { value: 'Bruce Cassidy', aliases: ['Cassidy'], rarity: 'legendary' },
      { value: 'Pat Burns', aliases: ['Burns'], rarity: 'legendary' }
    ],
    detail: 'Voted on by the NHL Broadcasters’ Association for coaching excellence.'
  },
  {
    id: 'q-060',
    category: 'History',
    prompt: 'Name a player who has scored 800 or more NHL regular-season goals.',
    answers: [
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe'], rarity: 'rare' }
    ],
    detail: 'Only three players in NHL history have reached the 800-goal plateau.'
  },
  {
    id: 'q-061',
    category: 'Players',
    prompt: 'Name a player who has won the Calder Trophy and later won the Hart Trophy.',
    answers: [
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'rare' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'rare' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'rare' }
    ],
    detail: 'Winning Rookie of the Year and later league MVP shows a star career from start to peak.'
  },
  {
    id: 'q-062',
    category: 'Teams',
    prompt: 'Name an NHL franchise that has won the Presidents’ Trophy for best regular-season record.',
    answers: [
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'uncommon' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'rare' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'rare' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'rare' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'legendary' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Detroit'], rarity: 'legendary' }
    ],
    detail: 'The Presidents’ Trophy rewards consistency across all 82 regular-season games.'
  },
  {
    id: 'q-063',
    category: 'Players',
    prompt: 'Name a player who has recorded 100+ points in multiple NHL seasons.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'uncommon' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon'], rarity: 'uncommon' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'rare' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'rare' },
      { value: 'David Pastrnak', aliases: ['Pastrnak', 'Pasta'], rarity: 'rare' },
      { value: 'J.T. Miller', aliases: ['JT Miller', 'Miller'], rarity: 'legendary' },
      { value: 'Artemi Panarin', aliases: ['Panarin'], rarity: 'legendary' }
    ],
    detail: 'Multi-time 100-point seasons separate top-tier point producers from the rest.'
  },
  {
    id: 'q-064',
    category: 'Teams',
    prompt: 'Name an NHL team that has never had an Original Six title.',
    answers: [
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'common' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'uncommon' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'uncommon' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'uncommon' },
      { value: 'Dallas Stars', aliases: ['Stars', 'Dallas'], rarity: 'rare' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'rare' },
      { value: 'Anaheim Ducks', aliases: ['Ducks', 'Anaheim'], rarity: 'legendary' }
    ],
    detail: 'Expansion and post-1967 franchises have brought Stanley Cups to new markets across North America.'
  },
  {
    id: 'q-065',
    category: 'History',
    prompt: 'Name a goaltender who won a Stanley Cup with two different NHL franchises.',
    answers: [
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'uncommon' },
      { value: 'Joe Nieuwendyk', aliases: ['Nieuwendyk'], rarity: 'legendary' },
      { value: 'Grant Fuhr', aliases: ['Fuhr'], rarity: 'legendary' },
      { value: 'Scott Niedermayer', aliases: ['Niedermayer'], rarity: 'legendary' }
    ],
    detail: 'Very few netminders have hoisted the Cup with more than one franchise.'
  },
  {
    id: 'q-066',
    category: 'Players',
    prompt: 'Name a player who has scored 400 or more NHL regular-season goals.',
    answers: [
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'uncommon' },
      { value: 'Steven Stamkos', aliases: ['Stamkos'], rarity: 'rare' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'rare' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'rare' },
      { value: 'David Pastrnak', aliases: ['Pastrnak', 'Pasta'], rarity: 'rare' },
      { value: 'John Tavares', aliases: ['Tavares', 'JT'], rarity: 'legendary' },
      { value: 'Anze Kopitar', aliases: ['Kopitar'], rarity: 'legendary' }
    ],
    detail: 'Reaching 400 goals reflects sustained finishing ability across many NHL seasons.'
  },
  {
    id: 'q-067',
    category: 'Teams',
    prompt: 'Name an NHL franchise with a bird in its logo or team name.',
    answers: [
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Anaheim Ducks', aliases: ['Ducks', 'Anaheim'], rarity: 'uncommon' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'uncommon' },
      { value: 'Seattle Kraken', aliases: ['Kraken', 'Seattle'], rarity: 'legendary' }
    ],
    detail: 'Penguins, Ducks, and Red Wings all feature winged emblems in hockey.'
  },
  {
    id: 'q-068',
    category: 'History',
    prompt: 'Name a player who won the Calder Trophy as a goaltender.',
    answers: [
      { value: 'Steve Mason', aliases: ['Mason'], rarity: 'rare' },
      { value: 'Evgeni Nabokov', aliases: ['Nabokov'], rarity: 'rare' },
      { value: 'Martin Brodeur', aliases: ['Brodeur'], rarity: 'uncommon' },
      { value: 'Ken Dryden', aliases: ['Dryden'], rarity: 'legendary' },
      { value: 'Frank Brimsek', aliases: ['Brimsek'], rarity: 'legendary' }
    ],
    detail: 'Rookies in net have occasionally taken home Rookie of the Year honors.'
  },
  {
    id: 'q-069',
    category: 'Players',
    prompt: 'Name a defenseman who has recorded 80 or more points in a single NHL season.',
    answers: [
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'common' },
      { value: 'Quinn Hughes', aliases: ['Hughes'], rarity: 'common' },
      { value: 'Erik Karlsson', aliases: ['Karlsson'], rarity: 'uncommon' },
      { value: 'Roman Josi', aliases: ['Josi'], rarity: 'uncommon' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'rare' },
      { value: 'Paul Coffey', aliases: ['Coffey'], rarity: 'rare' },
      { value: 'Brian Leetch', aliases: ['Leetch'], rarity: 'legendary' }
    ],
    detail: 'Eighty-point seasons from defensemen drive entire power plays and offenses.'
  },
  {
    id: 'q-070',
    category: 'Teams',
    prompt: 'Name an NHL franchise that has won a Stanley Cup in the 2020s.',
    answers: [
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'common' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'uncommon' },
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas'], rarity: 'uncommon' }
    ],
    detail: 'Tampa Bay, Colorado, Vegas, and Florida have claimed the Cup in the 2020s.'
  },
  {
    id: 'q-071',
    category: 'History',
    prompt: 'Name a player who scored 50 goals in 50 games or fewer in NHL history.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Maurice Richard', aliases: ['Richard'], rarity: 'rare' },
      { value: 'Mike Bossy', aliases: ['Bossy'], rarity: 'rare' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'rare' }
    ],
    detail: 'Fifty goals in 50 games is one of hockey’s most famous scoring benchmarks.'
  },
  {
    id: 'q-072',
    category: 'Players',
    prompt: 'Name a player who has won both the Hart Trophy and the Conn Smythe Trophy.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'rare' },
      { value: 'Joe Sakic', aliases: ['Sakic'], rarity: 'rare' },
      { value: 'Steve Yzerman', aliases: ['Yzerman'], rarity: 'legendary' }
    ],
    detail: 'Claiming both regular-season MVP and playoff MVP puts a player among all-time greats.'
  },
  {
    id: 'q-073',
    category: 'Teams',
    prompt: 'Name an NHL team located in the Eastern Conference.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'common' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'common' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'uncommon' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'uncommon' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'uncommon' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'uncommon' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'rare' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Ottawa'], rarity: 'rare' },
      { value: 'New Jersey Devils', aliases: ['Devils', 'New Jersey'], rarity: 'rare' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'rare' }
    ],
    detail: 'Sixteen teams compete in the Eastern Conference across the Atlantic and Metropolitan divisions.'
  },
  {
    id: 'q-074',
    category: 'Teams',
    prompt: 'Name an NHL team located in the Western Conference.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'common' },
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas'], rarity: 'uncommon' },
      { value: 'Dallas Stars', aliases: ['Stars', 'Dallas'], rarity: 'uncommon' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'uncommon' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' },
      { value: 'Minnesota Wild', aliases: ['Wild', 'Minnesota'], rarity: 'rare' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St. Louis'], rarity: 'rare' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings'], rarity: 'rare' },
      { value: 'Seattle Kraken', aliases: ['Kraken', 'Seattle'], rarity: 'rare' },
      { value: 'Utah Mammoth', aliases: ['Utah', 'Mammoth'], rarity: 'uncommon' }
    ],
    detail: 'Sixteen teams compete in the Western Conference across the Central and Pacific divisions.'
  },
  {
    id: 'q-075',
    category: 'History',
    prompt: 'Name a player who scored 100+ points in a single NHL season in the 2020s.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'common' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon'], rarity: 'uncommon' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'uncommon' },
      { value: 'David Pastrnak', aliases: ['Pastrnak', 'Pasta'], rarity: 'rare' },
      { value: 'Auston Matthews', aliases: ['Matthews'], rarity: 'rare' },
      { value: 'Artemi Panarin', aliases: ['Panarin'], rarity: 'rare' },
      { value: 'J.T. Miller', aliases: ['JT Miller', 'Miller'], rarity: 'legendary' },
      { value: 'Mikko Rantanen', aliases: ['Rantanen'], rarity: 'legendary' },
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'legendary' }
    ],
    detail: 'Offensive production has surged back up to triple digits for top NHL stars in the 2020s.'
  },
  {
    id: 'q-076',
    category: 'Players',
    prompt: 'Name a goaltender who has won a Stanley Cup as a starter in the salary-cap era.',
    answers: [
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy'], rarity: 'common' },
      { value: 'Sergei Bobrovsky', aliases: ['Bobrovsky'], rarity: 'uncommon' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'uncommon' },
      { value: 'Braden Holtby', aliases: ['Holtby'], rarity: 'rare' },
      { value: 'Marc-Andre Fleury', aliases: ['Fleury', 'Marc-Andre Fleury'], rarity: 'rare' },
      { value: 'Jordan Binnington', aliases: ['Binnington'], rarity: 'rare' },
      { value: 'Darcy Kuemper', aliases: ['Kuemper'], rarity: 'legendary' },
      { value: 'Adin Hill', aliases: ['Hill'], rarity: 'legendary' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'legendary' },
      { value: 'Cam Ward', aliases: ['Ward'], rarity: 'legendary' }
    ],
    detail: 'Winning 16 playoff games behind a starting goalie is a defining recipe for a Cup run.'
  },
  {
    id: 'q-077',
    category: 'Teams',
    prompt: 'Name a team that has won at least 10 Stanley Cups in franchise history.',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'uncommon' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'rare' }
    ],
    detail: 'Montreal, Toronto, and Detroit sit atop the all-time Stanley Cup leaderboard.'
  },
  {
    id: 'q-078',
    category: 'History',
    prompt: 'Name a player who has won the Norris Trophy at least three times.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom'], rarity: 'uncommon' },
      { value: 'Erik Karlsson', aliases: ['Karlsson'], rarity: 'rare' },
      { value: 'Doug Harvey', aliases: ['Harvey'], rarity: 'legendary' },
      { value: 'Raymond Bourque', aliases: ['Ray Bourque', 'Bourque'], rarity: 'legendary' }
    ],
    detail: 'Three or more Norris Trophies puts a defenseman among the greatest blue-liners ever.'
  },
  {
    id: 'q-079',
    category: 'Players',
    prompt: 'Name a Canadian player who has scored 50+ goals in an NHL season.',
    answers: [
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Nathan MacKinnon', aliases: ['MacKinnon'], rarity: 'uncommon' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'rare' },
      { value: 'Steven Stamkos', aliases: ['Stamkos'], rarity: 'rare' },
      { value: 'Zach Hyman', aliases: ['Hyman'], rarity: 'rare' },
      { value: 'Sam Reinhart', aliases: ['Reinhart'], rarity: 'rare' },
      { value: 'John Tavares', aliases: ['Tavares'], rarity: 'legendary' }
    ],
    detail: 'Canadian scorers have hit the 50-goal mark across both classic and modern eras.'
  },
  {
    id: 'q-080',
    category: 'Teams',
    prompt: 'Name an NHL team that plays in a snowy or cold-weather city.',
    answers: [
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'uncommon' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Calgary Flames', aliases: ['Flames', 'Calgary'], rarity: 'uncommon' },
      { value: 'Buffalo Sabres', aliases: ['Sabres', 'Buffalo'], rarity: 'rare' },
      { value: 'Minnesota Wild', aliases: ['Wild', 'Minnesota'], rarity: 'rare' },
      { value: 'Ottawa Senators', aliases: ['Senators', 'Ottawa'], rarity: 'rare' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Montreal'], rarity: 'rare' }
    ],
    detail: 'Cold-weather markets bring deep winter hockey culture and outdoor-game vibes.'
  },
  {
    id: 'q-081',
    category: 'History',
    prompt: 'Name a player who has won the Hart Trophy more than once.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Dominik Hasek', aliases: ['Hasek'], rarity: 'rare' },
      { value: 'Gordie Howe', aliases: ['Howe'], rarity: 'rare' }
    ],
    detail: 'Multiple Hart Trophies mark sustained MVP-level dominance in the NHL.'
  },
  {
    id: 'q-082',
    category: 'Players',
    prompt: 'Name a player who has played 1,000 or more NHL regular-season games.',
    answers: [
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Anze Kopitar', aliases: ['Kopitar'], rarity: 'rare' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'rare' },
      { value: 'Steven Stamkos', aliases: ['Stamkos'], rarity: 'rare' },
      { value: 'Brent Burns', aliases: ['Burns'], rarity: 'rare' },
      { value: 'Drew Doughty', aliases: ['Doughty'], rarity: 'legendary' },
      { value: 'Ryan Suter', aliases: ['Suter'], rarity: 'legendary' }
    ],
    detail: 'Crossing 1,000 NHL games is a major milestone of durability and staying power.'
  },
  {
    id: 'q-083',
    category: 'Teams',
    prompt: 'Name an NHL team that has played in a Game 7 of the Stanley Cup Final.',
    answers: [
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'common' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St. Louis'], rarity: 'rare' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'rare' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts'], rarity: 'rare' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Colorado'], rarity: 'rare' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'legendary' }
    ],
    detail: 'Game 7 of the Stanley Cup Final is the ultimate winner-take-all stage in hockey.'
  },
  {
    id: 'q-084',
    category: 'Players',
    prompt: 'Name a Russian-born player who has starred in the NHL.',
    answers: [
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov'], rarity: 'common' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'uncommon' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy'], rarity: 'uncommon' },
      { value: 'Igor Shesterkin', aliases: ['Shesterkin'], rarity: 'rare' },
      { value: 'Sergei Bobrovsky', aliases: ['Bobrovsky'], rarity: 'rare' },
      { value: 'Artemi Panarin', aliases: ['Panarin'], rarity: 'rare' },
      { value: 'Pavel Datsyuk', aliases: ['Datsyuk'], rarity: 'rare' },
      { value: 'Kirill Kaprizov', aliases: ['Kaprizov'], rarity: 'uncommon' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'legendary' },
      { value: 'Ilya Kovalchuk', aliases: ['Kovalchuk'], rarity: 'legendary' }
    ],
    detail: 'Russian forwards, defensemen, and goaltenders have left a huge mark on the NHL.'
  },
  {
    id: 'q-085',
    category: 'History',
    prompt: 'Name a player who has won the Art Ross Trophy at least three times.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Gordie Howe', aliases: ['Howe'], rarity: 'rare' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'rare' },
      { value: 'Phil Esposito', aliases: ['Esposito'], rarity: 'legendary' }
    ],
    detail: 'Leading the entire NHL in points three or more times takes elite vision and durability.'
  },
  {
    id: 'q-086',
    category: 'Teams',
    prompt: 'Name an NHL franchise that has never relocated.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'uncommon' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Detroit'], rarity: 'uncommon' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'rare' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'rare' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'rare' }
    ],
    detail: 'Many classic NHL clubs have stayed put in their home cities throughout their NHL history.'
  },
  {
    id: 'q-087',
    category: 'Players',
    prompt: 'Name a goaltender who has won the Vezina Trophy more than once.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur'], rarity: 'common' },
      { value: 'Dominik Hasek', aliases: ['Hasek'], rarity: 'uncommon' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'uncommon' },
      { value: 'Connor Hellebuyck', aliases: ['Hellebuyck'], rarity: 'uncommon' },
      { value: 'Sergei Bobrovsky', aliases: ['Bobrovsky'], rarity: 'rare' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'legendary' }
    ],
    detail: 'Winning multiple Vezinas confirms elite goaltending across multiple seasons.'
  },
  {
    id: 'q-088',
    category: 'History',
    prompt: 'Name a player who scored 70 or more goals in a single NHL regular season.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'uncommon' },
      { value: 'Teemu Selanne', aliases: ['Selanne', 'Teemu Selanne'], rarity: 'rare' },
      { value: 'Alexander Mogilny', aliases: ['Mogilny'], rarity: 'rare' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Phil Esposito', aliases: ['Esposito'], rarity: 'legendary' },
      { value: 'Jari Kurri', aliases: ['Kurri'], rarity: 'legendary' }
    ],
    detail: 'Seventy-goal campaigns are among the rarest scoring feats in NHL history.'
  },
  {
    id: 'q-089',
    category: 'Players',
    prompt: 'Name a defenseman who has won the Conn Smythe Trophy.',
    answers: [
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'common' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'uncommon' },
      { value: 'Victor Hedman', aliases: ['Hedman'], rarity: 'rare' },
      { value: 'Duncan Keith', aliases: ['Keith'], rarity: 'rare' },
      { value: 'Scott Niedermayer', aliases: ['Niedermayer'], rarity: 'legendary' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom'], rarity: 'legendary' },
      { value: 'Brian Leetch', aliases: ['Leetch'], rarity: 'legendary' }
    ],
    detail: 'Defensemen who dominate both ends in the playoffs can take home the Conn Smythe.'
  },
  {
    id: 'q-090',
    category: 'Teams',
    prompt: 'Name an NHL team that plays in a Sun Belt / warm-weather state.',
    answers: [
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'common' },
      { value: 'Vegas Golden Knights', aliases: ['Golden Knights', 'Vegas'], rarity: 'uncommon' },
      { value: 'Dallas Stars', aliases: ['Stars', 'Dallas'], rarity: 'uncommon' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'rare' },
      { value: 'Anaheim Ducks', aliases: ['Ducks', 'Anaheim'], rarity: 'rare' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings'], rarity: 'rare' },
      { value: 'San Jose Sharks', aliases: ['Sharks', 'San Jose'], rarity: 'rare' },
      { value: 'Nashville Predators', aliases: ['Predators', 'Preds'], rarity: 'legendary' }
    ],
    detail: 'Sun Belt hockey markets have produced powerhouse rosters and Stanley Cup champions.'
  },
  {
    id: 'q-091',
    category: 'Players',
    prompt: 'Name a player who has worn jersey #99, #66, or #87 in the NHL.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' }
    ],
    detail: 'Gretzky (#99), Lemieux (#66), and Crosby (#87) are iconic jersey numbers in hockey.'
  },
  {
    id: 'q-092',
    category: 'History',
    prompt: 'Name a player who has won the Stanley Cup at least four times.',
    answers: [
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'uncommon' },
      { value: 'Mark Messier', aliases: ['Messier'], rarity: 'rare' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom'], rarity: 'rare' },
      { value: 'Henri Richard', aliases: ['Richard'], rarity: 'rare' },
      { value: 'Jean Beliveau', aliases: ['Beliveau'], rarity: 'legendary' },
      { value: 'Mike Bossy', aliases: ['Bossy'], rarity: 'legendary' }
    ],
    detail: 'Four or more Stanley Cups places a player in rare championship territory.'
  },
  {
    id: 'q-093',
    category: 'Teams',
    prompt: 'Name an NHL team that has won a Stanley Cup in the 2010s.',
    answers: [
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'common' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings'], rarity: 'uncommon' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'rare' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'rare' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St. Louis'], rarity: 'rare' }
    ],
    detail: 'Chicago, Pittsburgh, Los Angeles, Boston, Washington, and St. Louis won Cups in the 2010s.'
  },
  {
    id: 'q-094',
    category: 'Players',
    prompt: 'Name a player who has recorded 200+ points in a single NHL regular season.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'rare' }
    ],
    detail: 'Only Gretzky and Lemieux have ever cracked 200 points in an NHL regular season.'
  },
  {
    id: 'q-095',
    category: 'Teams',
    prompt: 'Name an NHL team that has a mascot or nickname tied to weather, nature, or elements.',
    answers: [
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'common' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'common' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'uncommon' },
      { value: 'Calgary Flames', aliases: ['Flames', 'Calgary'], rarity: 'uncommon' },
      { value: 'Minnesota Wild', aliases: ['Wild', 'Minnesota'], rarity: 'rare' },
      { value: 'Seattle Kraken', aliases: ['Kraken', 'Seattle'], rarity: 'rare' }
    ],
    detail: 'Lightning, Avalanche, Hurricanes, Flames, Wild, and Kraken all draw from weather, nature, or myth.'
  },
  {
    id: 'q-096',
    category: 'History',
    prompt: 'Name a player who scored 1,000+ career NHL points.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Anze Kopitar', aliases: ['Kopitar'], rarity: 'rare' },
      { value: 'Steven Stamkos', aliases: ['Stamkos'], rarity: 'rare' },
      { value: 'Leon Draisaitl', aliases: ['Draisaitl'], rarity: 'rare' },
      { value: 'John Tavares', aliases: ['Tavares'], rarity: 'legendary' },
      { value: 'Claude Giroux', aliases: ['Giroux'], rarity: 'legendary' }
    ],
    detail: '1,000 career NHL points is one of the sport’s classic individual milestones.'
  },
  {
    id: 'q-097',
    category: 'Players',
    prompt: 'Name a player who has won the Selke Trophy more than once.',
    answers: [
      { value: 'Patrice Bergeron', aliases: ['Bergeron'], rarity: 'common' },
      { value: 'Pavel Datsyuk', aliases: ['Datsyuk'], rarity: 'uncommon' },
      { value: 'Aleksander Barkov', aliases: ['Barkov'], rarity: 'uncommon' },
      { value: 'Bob Gainey', aliases: ['Gainey'], rarity: 'rare' },
      { value: 'Guy Carbonneau', aliases: ['Carbonneau'], rarity: 'legendary' },
      { value: 'Jere Lehtinen', aliases: ['Lehtinen'], rarity: 'legendary' }
    ],
    detail: 'Patrice Bergeron leads all players with six Selke Trophies as top defensive forward.'
  },
  {
    id: 'q-098',
    category: 'Teams',
    prompt: 'Name a Canadian NHL team that has won the Stanley Cup in the modern era (since 1990).',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'uncommon' }
    ],
    detail: 'Montreal (1993) and Edmonton (1990) are the last Canadian clubs to lift the Stanley Cup.'
  },
  {
    id: 'q-099',
    category: 'History',
    prompt: 'Name a player who scored an overtime goal in a Stanley Cup Final game.',
    answers: [
      { value: 'Carter Verhaeghe', aliases: ['Verhaeghe'], rarity: 'rare' },
      { value: 'Artturi Lehkonen', aliases: ['Lehkonen'], rarity: 'rare' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Jason Arnott', aliases: ['Arnott'], rarity: 'legendary' },
      { value: 'Alec Martinez', aliases: ['Martinez'], rarity: 'legendary' }
    ],
    detail: 'Sudden-death overtime goals in the Stanley Cup Final are unforgettable moments.'
  },
  {
    id: 'q-100',
    category: 'Players',
    prompt: 'Name a player who has won the Calder Trophy and later won the Conn Smythe Trophy.',
    answers: [
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Cale Makar', aliases: ['Makar'], rarity: 'rare' },
      { value: 'Evgeni Malkin', aliases: ['Malkin'], rarity: 'rare' },
      { value: 'Ken Dryden', aliases: ['Dryden'], rarity: 'legendary' },
      { value: 'Joe Nieuwendyk', aliases: ['Nieuwendyk'], rarity: 'legendary' }
    ],
    detail: 'Going from Rookie of the Year to Playoff MVP shows both fast arrival and big-game clutch play.'
  },
  {
    id: 'q-101',
    category: 'Teams',
    prompt: 'Name an NHL franchise that has never missed the playoffs in consecutive seasons of recent eras or plays in a major hub.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Colorado'], rarity: 'uncommon' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Florida'], rarity: 'uncommon' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'uncommon' },
      { value: 'Dallas Stars', aliases: ['Stars', 'Dallas'], rarity: 'rare' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes'], rarity: 'rare' }
    ],
    detail: 'Contenders like Florida, Colorado, Edmonton, and Dallas have been regular postseason staples.'
  },
  {
    id: 'q-102',
    category: 'History',
    prompt: 'Name a player who has scored 600 or more NHL regular-season goals.',
    answers: [
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Wayne Gretzky', aliases: ['Gretzky'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux'], rarity: 'uncommon' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'uncommon' },
      { value: 'Sidney Crosby', aliases: ['Crosby'], rarity: 'uncommon' },
      { value: 'Steven Stamkos', aliases: ['Stamkos'], rarity: 'rare' },
      { value: 'Gordie Howe', aliases: ['Howe'], rarity: 'rare' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'rare' },
      { value: 'Teemu Selanne', aliases: ['Selanne', 'Teemu Selanne'], rarity: 'rare' },
      { value: 'Luc Robitaille', aliases: ['Robitaille'], rarity: 'legendary' }
    ],
    detail: 'Six hundred NHL goals places a scorer among the all-time finishing elite.'
  }
];
