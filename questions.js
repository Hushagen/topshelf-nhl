export const ALL_QUESTIONS = [
  {
    id: 'nhl-101',
    category: 'Awards',
    prompt: 'Name a player who has won the Hart Trophy at least 3 times.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'common' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Bobby Clarke', aliases: ['Clarke'], rarity: 'rare' },
      { value: 'Eddie Shore', aliases: ['Shore'], rarity: 'legendary' },
      { value: 'Howie Morenz', aliases: ['Morenz'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky holds the record with nine Hart Trophies, ahead of Gordie Howe with six.'
  },
  {
    id: 'nhl-102',
    category: 'Stanley Cup',
    prompt: 'Name an NHL franchise that has won at least 5 Stanley Cups.',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'uncommon' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'uncommon' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'uncommon' }
    ],
    detail: 'Montreal leads with 24 Stanley Cups, followed by Toronto with 13 and Detroit with 11.'
  },
  {
    id: 'nhl-103',
    category: 'Awards',
    prompt: 'Name a goaltender who has won the Conn Smythe Trophy.',
    answers: [
      { value: 'Patrick Roy', aliases: ['Roy', 'St. Patrick'], rarity: 'common' },
      { value: 'Ken Dryden', aliases: ['Dryden'], rarity: 'uncommon' },
      { value: 'Bernie Parent', aliases: ['Parent'], rarity: 'uncommon' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'uncommon' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'uncommon' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy', 'Vasy'], rarity: 'rare' },
      { value: 'Jean-Sébastien Giguère', aliases: ['Giguere', 'Jean-Sebastien Giguere'], rarity: 'rare' },
      { value: 'Ron Hextall', aliases: ['Hextall'], rarity: 'legendary' }
    ],
    detail: 'Patrick Roy won the Conn Smythe Trophy three times, in 1986, 1993 and 2001.'
  },
  {
    id: 'nhl-104',
    category: 'Records',
    prompt: 'Name a player who has scored at least 700 career NHL goals.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'uncommon' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'uncommon' },
      { value: 'Marcel Dionne', aliases: ['Dionne'], rarity: 'rare' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'rare' },
      { value: 'Mike Gartner', aliases: ['Gartner'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky retired with 894 NHL goals, and Alex Ovechkin passed that mark to set the all-time record.'
  },
  {
    id: 'nhl-105',
    category: 'Awards',
    prompt: 'Name a player who has won the Art Ross Trophy at least 4 times.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'uncommon' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'uncommon' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'rare' },
      { value: 'Stan Mikita', aliases: ['Mikita'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky won the Art Ross Trophy ten times as the NHL\'s leading scorer.'
  },
  {
    id: 'nhl-106',
    category: 'Records',
    prompt: 'Name a goaltender who has been credited with a goal in an NHL game.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur', 'Marty Brodeur'], rarity: 'common' },
      { value: 'Ron Hextall', aliases: ['Hextall'], rarity: 'common' },
      { value: 'Chris Osgood', aliases: ['Osgood'], rarity: 'uncommon' },
      { value: 'Evgeni Nabokov', aliases: ['Nabokov'], rarity: 'uncommon' },
      { value: 'Mike Smith', aliases: ['Smith'], rarity: 'uncommon' },
      { value: 'José Théodore', aliases: ['Theodore', 'Jose Theodore'], rarity: 'rare' },
      { value: 'Billy Smith', aliases: ['Smith', 'Battlin\' Billy Smith'], rarity: 'legendary' }
    ],
    detail: 'Ron Hextall became the first goaltender to shoot the puck into an opponent\'s net for a goal, on December 8, 1987.'
  },
  {
    id: 'nhl-107',
    category: 'Awards',
    prompt: 'Name a defenseman who has won the Norris Trophy at least 3 times.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom', 'Nicklas Lidström'], rarity: 'common' },
      { value: 'Ray Bourque', aliases: ['Bourque'], rarity: 'common' },
      { value: 'Doug Harvey', aliases: ['Harvey'], rarity: 'uncommon' },
      { value: 'Paul Coffey', aliases: ['Coffey'], rarity: 'uncommon' },
      { value: 'Denis Potvin', aliases: ['Potvin'], rarity: 'rare' },
      { value: 'Pierre Pilote', aliases: ['Pilote'], rarity: 'legendary' }
    ],
    detail: 'Bobby Orr won eight consecutive Norris Trophies from 1968 to 1975.'
  },
  {
    id: 'nhl-108',
    category: 'Records',
    prompt: 'Name a defenseman who has scored 100 or more points in an NHL season.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Paul Coffey', aliases: ['Coffey'], rarity: 'common' },
      { value: 'Brian Leetch', aliases: ['Leetch'], rarity: 'uncommon' },
      { value: 'Denis Potvin', aliases: ['Potvin'], rarity: 'uncommon' },
      { value: 'Erik Karlsson', aliases: ['Karlsson'], rarity: 'rare' },
      { value: 'Al MacInnis', aliases: ['MacInnis'], rarity: 'rare' }
    ],
    detail: 'Bobby Orr was the first NHL defenseman to reach 100 points in a season, doing so in 1969-70.'
  },
  {
    id: 'nhl-109',
    category: 'Olympics',
    prompt: 'Name a host city where Canada\'s men\'s hockey team won Olympic gold.',
    answers: [
      { value: 'Vancouver', aliases: ['Vancouver 2010'], rarity: 'common' },
      { value: 'Salt Lake City', aliases: ['Salt Lake', 'SLC', 'Salt Lake City 2002'], rarity: 'common' },
      { value: 'Sochi', aliases: ['Sochi 2014'], rarity: 'uncommon' },
      { value: 'Lake Placid', aliases: ['Lake Placid 1932'], rarity: 'rare' },
      { value: 'Oslo', aliases: ['Oslo 1952'], rarity: 'rare' },
      { value: 'St. Moritz', aliases: ['Saint Moritz', 'St Moritz'], rarity: 'legendary' },
      { value: 'Chamonix', aliases: ['Chamonix 1924'], rarity: 'legendary' },
      { value: 'Antwerp', aliases: ['Antwerp 1920'], rarity: 'legendary' }
    ],
    detail: 'Canada\'s men have won Olympic hockey gold at Games including Antwerp 1920, Chamonix 1924, Salt Lake City 2002, Vancouver 2010 and Sochi 2014.'
  },
  {
    id: 'nhl-110',
    category: 'Olympics',
    prompt: 'Name a country that has won an Olympic gold medal in men\'s ice hockey.',
    answers: [
      { value: 'Canada', aliases: ['CAN'], rarity: 'common' },
      { value: 'Soviet Union', aliases: ['USSR', 'Soviets', 'CCCP'], rarity: 'common' },
      { value: 'United States', aliases: ['USA', 'US', 'America'], rarity: 'common' },
      { value: 'Sweden', aliases: ['SWE'], rarity: 'uncommon' },
      { value: 'Finland', aliases: ['FIN'], rarity: 'uncommon' },
      { value: 'Czech Republic', aliases: ['Czechia', 'CZE'], rarity: 'rare' },
      { value: 'Great Britain', aliases: ['Britain', 'GBR', 'UK'], rarity: 'legendary' }
    ],
    detail: 'The Soviet Union won seven Olympic men\'s hockey gold medals between 1956 and 1988.'
  },
  {
    id: 'nhl-111',
    category: 'Records',
    prompt: 'Name a goaltender with at least 450 career NHL regular-season wins.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur', 'Marty Brodeur'], rarity: 'common' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'common' },
      { value: 'Marc-André Fleury', aliases: ['Fleury', 'Marc-Andre Fleury', 'Flower'], rarity: 'uncommon' },
      { value: 'Roberto Luongo', aliases: ['Luongo', 'Bobby Lu'], rarity: 'uncommon' },
      { value: 'Ed Belfour', aliases: ['Belfour', 'Eddie the Eagle'], rarity: 'rare' },
      { value: 'Henrik Lundqvist', aliases: ['Lundqvist', 'King Henrik'], rarity: 'rare' },
      { value: 'Curtis Joseph', aliases: ['Joseph', 'Cujo'], rarity: 'legendary' }
    ],
    detail: 'Martin Brodeur holds the NHL record with 691 career regular-season wins.'
  },
  {
    id: 'nhl-112',
    category: 'Awards',
    prompt: 'Name a goaltender who has won the Hart Trophy.',
    answers: [
      { value: 'Dominik Hasek', aliases: ['Hasek', 'Dominik Hašek', 'The Dominator'], rarity: 'common' },
      { value: 'Carey Price', aliases: ['Price'], rarity: 'common' },
      { value: 'Jacques Plante', aliases: ['Plante'], rarity: 'uncommon' },
      { value: 'José Théodore', aliases: ['Theodore', 'Jose Theodore'], rarity: 'uncommon' },
      { value: 'Connor Hellebuyck', aliases: ['Hellebuyck', 'Hellebuck'], rarity: 'uncommon' },
      { value: 'Al Rollins', aliases: ['Rollins'], rarity: 'legendary' },
      { value: 'Chuck Rayner', aliases: ['Rayner'], rarity: 'legendary' },
      { value: 'Roy Worters', aliases: ['Worters', 'Shrimp Worters'], rarity: 'legendary' }
    ],
    detail: 'Dominik Hasek won back-to-back Hart Trophies in 1997 and 1998 with the Buffalo Sabres.'
  },
  {
    id: 'nhl-113',
    category: 'Players',
    prompt: 'Name a professional team Wayne Gretzky played for in the NHL or WHA.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings', 'Los Angeles'], rarity: 'common' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'uncommon' },
      { value: 'Indianapolis Racers', aliases: ['Racers', 'Indianapolis'], rarity: 'rare' }
    ],
    detail: 'Gretzky began his pro career in the WHA with the Indianapolis Racers and Edmonton Oilers before the NHL.'
  },
  {
    id: 'nhl-114',
    category: 'Coaches',
    prompt: 'Name an NHL team that Scotty Bowman coached.',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'common' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'uncommon' },
      { value: 'Buffalo Sabres', aliases: ['Sabres', 'Buffalo'], rarity: 'rare' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'rare' }
    ],
    detail: 'Scotty Bowman won nine Stanley Cups as a head coach, with Montreal, Pittsburgh and Detroit.'
  },
  {
    id: 'nhl-115',
    category: 'Franchises',
    prompt: 'Name an NHL franchise that relocated to a new city.',
    answers: [
      { value: 'Quebec Nordiques', aliases: ['Nordiques', 'Quebec'], rarity: 'common' },
      { value: 'Hartford Whalers', aliases: ['Whalers', 'Hartford'], rarity: 'common' },
      { value: 'Minnesota North Stars', aliases: ['North Stars', 'Minnesota'], rarity: 'uncommon' },
      { value: 'Atlanta Thrashers', aliases: ['Thrashers'], rarity: 'uncommon' },
      { value: 'Atlanta Flames', aliases: ['Flames (Atlanta)'], rarity: 'rare' },
      { value: 'Colorado Rockies', aliases: ['Rockies'], rarity: 'rare' },
      { value: 'Kansas City Scouts', aliases: ['Scouts', 'Kansas City'], rarity: 'legendary' },
      { value: 'California Golden Seals', aliases: ['Golden Seals', 'Seals', 'Oakland Seals'], rarity: 'legendary' }
    ],
    detail: 'The Nordiques became the Colorado Avalanche in 1995 and the Whalers became the Carolina Hurricanes in 1997.'
  },
  {
    id: 'nhl-116',
    category: 'Awards',
    prompt: 'Name a Boston Bruins player who won the Hart Trophy while playing for Boston.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'uncommon' },
      { value: 'Eddie Shore', aliases: ['Shore'], rarity: 'rare' },
      { value: 'Bill Cowley', aliases: ['Cowley'], rarity: 'legendary' }
    ],
    detail: 'Eddie Shore won four Hart Trophies with Boston, and Bobby Orr won three straight from 1970 to 1972.'
  },
  {
    id: 'nhl-117',
    category: 'World Juniors',
    prompt: 'Name a Canadian city that has hosted the IIHF World Junior Championship.',
    answers: [
      { value: 'Edmonton', aliases: ['Edmonton, Alberta'], rarity: 'common' },
      { value: 'Toronto', aliases: ['Toronto, Ontario'], rarity: 'common' },
      { value: 'Montreal', aliases: ['Montréal'], rarity: 'common' },
      { value: 'Ottawa', aliases: ['Ottawa, Ontario'], rarity: 'uncommon' },
      { value: 'Vancouver', aliases: ['Vancouver, BC'], rarity: 'uncommon' },
      { value: 'Calgary', aliases: ['Calgary, Alberta'], rarity: 'uncommon' },
      { value: 'Saskatoon', aliases: ['Saskatoon, Saskatchewan'], rarity: 'rare' },
      { value: 'Halifax', aliases: ['Halifax, Nova Scotia'], rarity: 'rare' }
    ],
    detail: 'Canadian cities including Edmonton, Ottawa, Toronto, Montreal and Vancouver have all hosted the World Juniors.'
  },
  {
    id: 'nhl-118',
    category: 'Hall of Fame',
    prompt: 'Name a Soviet or Russian-born player inducted into the Hockey Hall of Fame.',
    answers: [
      { value: 'Vladislav Tretiak', aliases: ['Tretiak', 'Vladimir Tretiak'], rarity: 'common' },
      { value: 'Pavel Bure', aliases: ['Bure', 'The Russian Rocket'], rarity: 'common' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'uncommon' },
      { value: 'Slava Fetisov', aliases: ['Fetisov', 'Viacheslav Fetisov', 'Vyacheslav Fetisov'], rarity: 'uncommon' },
      { value: 'Igor Larionov', aliases: ['Larionov', 'The Professor'], rarity: 'rare' },
      { value: 'Valeri Kharlamov', aliases: ['Kharlamov'], rarity: 'rare' },
      { value: 'Sergei Makarov', aliases: ['Makarov'], rarity: 'legendary' }
    ],
    detail: 'Goaltender Vladislav Tretiak was inducted into the Hockey Hall of Fame in 1989.'
  },
  {
    id: 'nhl-119',
    category: 'Records',
    prompt: 'Name a player who has scored five goals in a single NHL regular-season game.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'common' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'uncommon' },
      { value: 'Peter Bondra', aliases: ['Bondra'], rarity: 'uncommon' },
      { value: 'Maurice Richard', aliases: ['Richard', 'Rocket Richard', 'The Rocket'], rarity: 'uncommon' },
      { value: 'Bryan Trottier', aliases: ['Trottier'], rarity: 'rare' },
      { value: 'Red Berenson', aliases: ['Berenson'], rarity: 'legendary' },
      { value: 'Joe Malone', aliases: ['Malone', 'Phantom Joe Malone'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky scored five goals in a game four times in his NHL career.'
  },
  {
    id: 'nhl-120',
    category: 'Stanley Cup',
    prompt: 'Name a team that won the Stanley Cup between 2010 and 2019.',
    answers: [
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'common' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings', 'Los Angeles'], rarity: 'uncommon' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'uncommon' }
    ],
    detail: 'Chicago won in 2010, 2013 and 2015, while the Los Angeles Kings won in 2012 and 2014.'
  },
  {
    id: 'nhl-121',
    category: 'Awards',
    prompt: 'Name a player who won the Hart Trophy between 2010 and 2019.',
    answers: [
      { value: 'Sidney Crosby', aliases: ['Crosby', 'Sid'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Carey Price', aliases: ['Price'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov', 'Kuch'], rarity: 'uncommon' },
      { value: 'Evgeni Malkin', aliases: ['Malkin', 'Geno'], rarity: 'rare' },
      { value: 'Taylor Hall', aliases: ['Hall'], rarity: 'rare' },
      { value: 'Corey Perry', aliases: ['Perry'], rarity: 'rare' },
      { value: 'Henrik Sedin', aliases: ['Sedin'], rarity: 'legendary' }
    ],
    detail: 'Connor McDavid won in 2017, Taylor Hall in 2018 and Nikita Kucherov in 2019.'
  },
  {
    id: 'nhl-122',
    category: 'Records',
    prompt: 'Name a player who has scored 60 or more goals in an NHL season.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'common' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'common' },
      { value: 'Mike Bossy', aliases: ['Bossy'], rarity: 'uncommon' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'uncommon' },
      { value: 'Teemu Selanne', aliases: ['Selanne', 'Teemu Selänne', 'The Finnish Flash'], rarity: 'uncommon' },
      { value: 'Steve Yzerman', aliases: ['Yzerman', 'Stevie Y'], rarity: 'rare' },
      { value: 'Bernie Nicholls', aliases: ['Nicholls'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky scored 92 goals in 1981-82, the NHL single-season record.'
  },
  {
    id: 'nhl-123',
    category: 'Franchises',
    prompt: 'Name a player who has captained the Montreal Canadiens.',
    answers: [
      { value: 'Jean Béliveau', aliases: ['Beliveau', 'Jean Beliveau'], rarity: 'common' },
      { value: 'Maurice Richard', aliases: ['Richard', 'Rocket Richard', 'The Rocket'], rarity: 'common' },
      { value: 'Henri Richard', aliases: ['Pocket Rocket'], rarity: 'uncommon' },
      { value: 'Bob Gainey', aliases: ['Gainey'], rarity: 'uncommon' },
      { value: 'Saku Koivu', aliases: ['Koivu'], rarity: 'uncommon' },
      { value: 'Shea Weber', aliases: ['Weber'], rarity: 'uncommon' },
      { value: 'Yvan Cournoyer', aliases: ['Cournoyer', 'The Roadrunner'], rarity: 'rare' },
      { value: 'Guy Carbonneau', aliases: ['Carbonneau'], rarity: 'rare' }
    ],
    detail: 'Jean Béliveau captained the Canadiens from 1961 to 1971.'
  },
  {
    id: 'nhl-124',
    category: 'Players',
    prompt: 'Name a professional team Mark Messier played for in the NHL or WHA.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'common' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'uncommon' },
      { value: 'Cincinnati Stingers', aliases: ['Stingers', 'Cincinnati'], rarity: 'rare' },
      { value: 'Indianapolis Racers', aliases: ['Racers', 'Indianapolis'], rarity: 'legendary' }
    ],
    detail: 'Mark Messier played WHA games with the Indianapolis Racers and Cincinnati Stingers in 1978-79 before joining Edmonton.'
  },
  {
    id: 'nhl-101',
    category: 'Awards',
    prompt: 'Name a player who has won the Hart Trophy at least 3 times.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'common' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'uncommon' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'uncommon' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Bobby Clarke', aliases: ['Clarke'], rarity: 'rare' },
      { value: 'Eddie Shore', aliases: ['Shore'], rarity: 'legendary' },
      { value: 'Howie Morenz', aliases: ['Morenz'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky holds the record with nine Hart Trophies, ahead of Gordie Howe with six.'
  },
  {
    id: 'nhl-102',
    category: 'Stanley Cup',
    prompt: 'Name an NHL franchise that has won at least 5 Stanley Cups.',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'uncommon' },
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'uncommon' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'uncommon' }
    ],
    detail: 'Montreal leads with 24 Stanley Cups, followed by Toronto with 13 and Detroit with 11.'
  },
  {
    id: 'nhl-103',
    category: 'Awards',
    prompt: 'Name a goaltender who has won the Conn Smythe Trophy.',
    answers: [
      { value: 'Patrick Roy', aliases: ['Roy', 'St. Patrick'], rarity: 'common' },
      { value: 'Ken Dryden', aliases: ['Dryden'], rarity: 'uncommon' },
      { value: 'Bernie Parent', aliases: ['Parent'], rarity: 'uncommon' },
      { value: 'Tim Thomas', aliases: ['Thomas'], rarity: 'uncommon' },
      { value: 'Jonathan Quick', aliases: ['Quick'], rarity: 'uncommon' },
      { value: 'Andrei Vasilevskiy', aliases: ['Vasilevskiy', 'Vasy'], rarity: 'rare' },
      { value: 'Jean-Sébastien Giguère', aliases: ['Giguere', 'Jean-Sebastien Giguere'], rarity: 'rare' },
      { value: 'Ron Hextall', aliases: ['Hextall'], rarity: 'legendary' }
    ],
    detail: 'Patrick Roy won the Conn Smythe Trophy three times, in 1986, 1993 and 2001.'
  },
  {
    id: 'nhl-104',
    category: 'Records',
    prompt: 'Name a player who has scored at least 700 career NHL goals.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'uncommon' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'uncommon' },
      { value: 'Marcel Dionne', aliases: ['Dionne'], rarity: 'rare' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'rare' },
      { value: 'Mike Gartner', aliases: ['Gartner'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky retired with 894 NHL goals, and Alex Ovechkin passed that mark to set the all-time record.'
  },
  {
    id: 'nhl-105',
    category: 'Awards',
    prompt: 'Name a player who has won the Art Ross Trophy at least 4 times.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'common' },
      { value: 'Gordie Howe', aliases: ['Howe', 'Mr. Hockey'], rarity: 'uncommon' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'uncommon' },
      { value: 'Jaromir Jagr', aliases: ['Jagr'], rarity: 'uncommon' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'rare' },
      { value: 'Stan Mikita', aliases: ['Mikita'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky won the Art Ross Trophy ten times as the NHL\'s leading scorer.'
  },
  {
    id: 'nhl-106',
    category: 'Records',
    prompt: 'Name a goaltender who has been credited with a goal in an NHL game.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur', 'Marty Brodeur'], rarity: 'common' },
      { value: 'Ron Hextall', aliases: ['Hextall'], rarity: 'common' },
      { value: 'Chris Osgood', aliases: ['Osgood'], rarity: 'uncommon' },
      { value: 'Evgeni Nabokov', aliases: ['Nabokov'], rarity: 'uncommon' },
      { value: 'Mike Smith', aliases: ['Smith'], rarity: 'uncommon' },
      { value: 'José Théodore', aliases: ['Theodore', 'Jose Theodore'], rarity: 'rare' },
      { value: 'Billy Smith', aliases: ['Smith', 'Battlin\' Billy Smith'], rarity: 'legendary' }
    ],
    detail: 'Ron Hextall became the first goaltender to shoot the puck into an opponent\'s net for a goal, on December 8, 1987.'
  },
  {
    id: 'nhl-107',
    category: 'Awards',
    prompt: 'Name a defenseman who has won the Norris Trophy at least 3 times.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Nicklas Lidstrom', aliases: ['Lidstrom', 'Nicklas Lidström'], rarity: 'common' },
      { value: 'Ray Bourque', aliases: ['Bourque'], rarity: 'common' },
      { value: 'Doug Harvey', aliases: ['Harvey'], rarity: 'uncommon' },
      { value: 'Paul Coffey', aliases: ['Coffey'], rarity: 'uncommon' },
      { value: 'Denis Potvin', aliases: ['Potvin'], rarity: 'rare' },
      { value: 'Pierre Pilote', aliases: ['Pilote'], rarity: 'legendary' }
    ],
    detail: 'Bobby Orr won eight consecutive Norris Trophies from 1968 to 1975.'
  },
  {
    id: 'nhl-108',
    category: 'Records',
    prompt: 'Name a defenseman who has scored 100 or more points in an NHL season.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Paul Coffey', aliases: ['Coffey'], rarity: 'common' },
      { value: 'Brian Leetch', aliases: ['Leetch'], rarity: 'uncommon' },
      { value: 'Denis Potvin', aliases: ['Potvin'], rarity: 'uncommon' },
      { value: 'Erik Karlsson', aliases: ['Karlsson'], rarity: 'rare' },
      { value: 'Al MacInnis', aliases: ['MacInnis'], rarity: 'rare' }
    ],
    detail: 'Bobby Orr was the first NHL defenseman to reach 100 points in a season, doing so in 1969-70.'
  },
  {
    id: 'nhl-109',
    category: 'Olympics',
    prompt: 'Name a host city where Canada\'s men\'s hockey team won Olympic gold.',
    answers: [
      { value: 'Vancouver', aliases: ['Vancouver 2010'], rarity: 'common' },
      { value: 'Salt Lake City', aliases: ['Salt Lake', 'SLC', 'Salt Lake City 2002'], rarity: 'common' },
      { value: 'Sochi', aliases: ['Sochi 2014'], rarity: 'uncommon' },
      { value: 'Lake Placid', aliases: ['Lake Placid 1932'], rarity: 'rare' },
      { value: 'Oslo', aliases: ['Oslo 1952'], rarity: 'rare' },
      { value: 'St. Moritz', aliases: ['Saint Moritz', 'St Moritz'], rarity: 'legendary' },
      { value: 'Chamonix', aliases: ['Chamonix 1924'], rarity: 'legendary' },
      { value: 'Antwerp', aliases: ['Antwerp 1920'], rarity: 'legendary' }
    ],
    detail: 'Canada\'s men have won Olympic hockey gold at Games including Antwerp 1920, Chamonix 1924, Salt Lake City 2002, Vancouver 2010 and Sochi 2014.'
  },
  {
    id: 'nhl-110',
    category: 'Olympics',
    prompt: 'Name a country that has won an Olympic gold medal in men\'s ice hockey.',
    answers: [
      { value: 'Canada', aliases: ['CAN'], rarity: 'common' },
      { value: 'Soviet Union', aliases: ['USSR', 'Soviets', 'CCCP'], rarity: 'common' },
      { value: 'United States', aliases: ['USA', 'US', 'America'], rarity: 'common' },
      { value: 'Sweden', aliases: ['SWE'], rarity: 'uncommon' },
      { value: 'Finland', aliases: ['FIN'], rarity: 'uncommon' },
      { value: 'Czech Republic', aliases: ['Czechia', 'CZE'], rarity: 'rare' },
      { value: 'Great Britain', aliases: ['Britain', 'GBR', 'UK'], rarity: 'legendary' }
    ],
    detail: 'The Soviet Union won seven Olympic men\'s hockey gold medals between 1956 and 1988.'
  },
  {
    id: 'nhl-111',
    category: 'Records',
    prompt: 'Name a goaltender with at least 450 career NHL regular-season wins.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur', 'Marty Brodeur'], rarity: 'common' },
      { value: 'Patrick Roy', aliases: ['Roy'], rarity: 'common' },
      { value: 'Marc-André Fleury', aliases: ['Fleury', 'Marc-Andre Fleury', 'Flower'], rarity: 'uncommon' },
      { value: 'Roberto Luongo', aliases: ['Luongo', 'Bobby Lu'], rarity: 'uncommon' },
      { value: 'Ed Belfour', aliases: ['Belfour', 'Eddie the Eagle'], rarity: 'rare' },
      { value: 'Henrik Lundqvist', aliases: ['Lundqvist', 'King Henrik'], rarity: 'rare' },
      { value: 'Curtis Joseph', aliases: ['Joseph', 'Cujo'], rarity: 'legendary' }
    ],
    detail: 'Martin Brodeur holds the NHL record with 691 career regular-season wins.'
  },
  {
    id: 'nhl-112',
    category: 'Awards',
    prompt: 'Name a goaltender who has won the Hart Trophy.',
    answers: [
      { value: 'Dominik Hasek', aliases: ['Hasek', 'Dominik Hašek', 'The Dominator'], rarity: 'common' },
      { value: 'Carey Price', aliases: ['Price'], rarity: 'common' },
      { value: 'Jacques Plante', aliases: ['Plante'], rarity: 'uncommon' },
      { value: 'José Théodore', aliases: ['Theodore', 'Jose Theodore'], rarity: 'uncommon' },
      { value: 'Connor Hellebuyck', aliases: ['Hellebuyck', 'Hellebuck'], rarity: 'uncommon' },
      { value: 'Al Rollins', aliases: ['Rollins'], rarity: 'legendary' },
      { value: 'Chuck Rayner', aliases: ['Rayner'], rarity: 'legendary' },
      { value: 'Roy Worters', aliases: ['Worters', 'Shrimp Worters'], rarity: 'legendary' }
    ],
    detail: 'Dominik Hasek won back-to-back Hart Trophies in 1997 and 1998 with the Buffalo Sabres.'
  },
  {
    id: 'nhl-113',
    category: 'Players',
    prompt: 'Name a professional team Wayne Gretzky played for in the NHL or WHA.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings', 'Los Angeles'], rarity: 'common' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'uncommon' },
      { value: 'Indianapolis Racers', aliases: ['Racers', 'Indianapolis'], rarity: 'rare' }
    ],
    detail: 'Gretzky began his pro career in the WHA with the Indianapolis Racers and Edmonton Oilers before the NHL.'
  },
  {
    id: 'nhl-114',
    category: 'Coaches',
    prompt: 'Name an NHL team that Scotty Bowman coached.',
    answers: [
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'common' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'uncommon' },
      { value: 'Buffalo Sabres', aliases: ['Sabres', 'Buffalo'], rarity: 'rare' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'rare' }
    ],
    detail: 'Scotty Bowman won nine Stanley Cups as a head coach, with Montreal, Pittsburgh and Detroit.'
  },
  {
    id: 'nhl-115',
    category: 'Franchises',
    prompt: 'Name an NHL franchise that relocated to a new city.',
    answers: [
      { value: 'Quebec Nordiques', aliases: ['Nordiques', 'Quebec'], rarity: 'common' },
      { value: 'Hartford Whalers', aliases: ['Whalers', 'Hartford'], rarity: 'common' },
      { value: 'Minnesota North Stars', aliases: ['North Stars', 'Minnesota'], rarity: 'uncommon' },
      { value: 'Atlanta Thrashers', aliases: ['Thrashers'], rarity: 'uncommon' },
      { value: 'Atlanta Flames', aliases: ['Flames (Atlanta)'], rarity: 'rare' },
      { value: 'Colorado Rockies', aliases: ['Rockies'], rarity: 'rare' },
      { value: 'Kansas City Scouts', aliases: ['Scouts', 'Kansas City'], rarity: 'legendary' },
      { value: 'California Golden Seals', aliases: ['Golden Seals', 'Seals', 'Oakland Seals'], rarity: 'legendary' }
    ],
    detail: 'The Nordiques became the Colorado Avalanche in 1995 and the Whalers became the Carolina Hurricanes in 1997.'
  },
  {
    id: 'nhl-116',
    category: 'Awards',
    prompt: 'Name a Boston Bruins player who won the Hart Trophy while playing for Boston.',
    answers: [
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'common' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'uncommon' },
      { value: 'Eddie Shore', aliases: ['Shore'], rarity: 'rare' },
      { value: 'Bill Cowley', aliases: ['Cowley'], rarity: 'legendary' }
    ],
    detail: 'Eddie Shore won four Hart Trophies with Boston, and Bobby Orr won three straight from 1970 to 1972.'
  },
  {
    id: 'nhl-117',
    category: 'World Juniors',
    prompt: 'Name a Canadian city that has hosted the IIHF World Junior Championship.',
    answers: [
      { value: 'Edmonton', aliases: ['Edmonton, Alberta'], rarity: 'common' },
      { value: 'Toronto', aliases: ['Toronto, Ontario'], rarity: 'common' },
      { value: 'Montreal', aliases: ['Montréal'], rarity: 'common' },
      { value: 'Ottawa', aliases: ['Ottawa, Ontario'], rarity: 'uncommon' },
      { value: 'Vancouver', aliases: ['Vancouver, BC'], rarity: 'uncommon' },
      { value: 'Calgary', aliases: ['Calgary, Alberta'], rarity: 'uncommon' },
      { value: 'Saskatoon', aliases: ['Saskatoon, Saskatchewan'], rarity: 'rare' },
      { value: 'Halifax', aliases: ['Halifax, Nova Scotia'], rarity: 'rare' }
    ],
    detail: 'Canadian cities including Edmonton, Ottawa, Toronto, Montreal and Vancouver have all hosted the World Juniors.'
  },
  {
    id: 'nhl-118',
    category: 'Hall of Fame',
    prompt: 'Name a Soviet or Russian-born player inducted into the Hockey Hall of Fame.',
    answers: [
      { value: 'Vladislav Tretiak', aliases: ['Tretiak', 'Vladimir Tretiak'], rarity: 'common' },
      { value: 'Pavel Bure', aliases: ['Bure', 'The Russian Rocket'], rarity: 'common' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'uncommon' },
      { value: 'Slava Fetisov', aliases: ['Fetisov', 'Viacheslav Fetisov', 'Vyacheslav Fetisov'], rarity: 'uncommon' },
      { value: 'Igor Larionov', aliases: ['Larionov', 'The Professor'], rarity: 'rare' },
      { value: 'Valeri Kharlamov', aliases: ['Kharlamov'], rarity: 'rare' },
      { value: 'Sergei Makarov', aliases: ['Makarov'], rarity: 'legendary' }
    ],
    detail: 'Goaltender Vladislav Tretiak was inducted into the Hockey Hall of Fame in 1989.'
  },
  {
    id: 'nhl-119',
    category: 'Records',
    prompt: 'Name a player who has scored five goals in a single NHL regular-season game.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'common' },
      { value: 'Sergei Fedorov', aliases: ['Fedorov'], rarity: 'uncommon' },
      { value: 'Peter Bondra', aliases: ['Bondra'], rarity: 'uncommon' },
      { value: 'Maurice Richard', aliases: ['Richard', 'Rocket Richard', 'The Rocket'], rarity: 'uncommon' },
      { value: 'Bryan Trottier', aliases: ['Trottier'], rarity: 'rare' },
      { value: 'Red Berenson', aliases: ['Berenson'], rarity: 'legendary' },
      { value: 'Joe Malone', aliases: ['Malone', 'Phantom Joe Malone'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky scored five goals in a game four times in his NHL career.'
  },
  {
    id: 'nhl-120',
    category: 'Stanley Cup',
    prompt: 'Name a team that won the Stanley Cup between 2010 and 2019.',
    answers: [
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'common' },
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Los Angeles Kings', aliases: ['Kings', 'LA Kings', 'Los Angeles'], rarity: 'uncommon' },
      { value: 'Washington Capitals', aliases: ['Capitals', 'Caps', 'Washington'], rarity: 'uncommon' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St Louis Blues', 'St. Louis'], rarity: 'uncommon' }
    ],
    detail: 'Chicago won in 2010, 2013 and 2015, while the Los Angeles Kings won in 2012 and 2014.'
  },
  {
    id: 'nhl-121',
    category: 'Awards',
    prompt: 'Name a player who won the Hart Trophy between 2010 and 2019.',
    answers: [
      { value: 'Sidney Crosby', aliases: ['Crosby', 'Sid'], rarity: 'common' },
      { value: 'Alex Ovechkin', aliases: ['Ovechkin', 'Ovi'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid'], rarity: 'common' },
      { value: 'Carey Price', aliases: ['Price'], rarity: 'uncommon' },
      { value: 'Patrick Kane', aliases: ['Kane'], rarity: 'uncommon' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov', 'Kuch'], rarity: 'uncommon' },
      { value: 'Evgeni Malkin', aliases: ['Malkin', 'Geno'], rarity: 'rare' },
      { value: 'Taylor Hall', aliases: ['Hall'], rarity: 'rare' },
      { value: 'Corey Perry', aliases: ['Perry'], rarity: 'rare' },
      { value: 'Henrik Sedin', aliases: ['Sedin'], rarity: 'legendary' }
    ],
    detail: 'Connor McDavid won in 2017, Taylor Hall in 2018 and Nikita Kucherov in 2019.'
  },
  {
    id: 'nhl-122',
    category: 'Records',
    prompt: 'Name a player who has scored 60 or more goals in an NHL season.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'common' },
      { value: 'Brett Hull', aliases: ['Hull'], rarity: 'common' },
      { value: 'Mike Bossy', aliases: ['Bossy'], rarity: 'uncommon' },
      { value: 'Phil Esposito', aliases: ['Esposito', 'Espo'], rarity: 'uncommon' },
      { value: 'Teemu Selanne', aliases: ['Selanne', 'Teemu Selänne', 'The Finnish Flash'], rarity: 'uncommon' },
      { value: 'Steve Yzerman', aliases: ['Yzerman', 'Stevie Y'], rarity: 'rare' },
      { value: 'Bernie Nicholls', aliases: ['Nicholls'], rarity: 'legendary' }
    ],
    detail: 'Wayne Gretzky scored 92 goals in 1981-82, the NHL single-season record.'
  },
  {
    id: 'nhl-123',
    category: 'Franchises',
    prompt: 'Name a player who has captained the Montreal Canadiens.',
    answers: [
      { value: 'Jean Béliveau', aliases: ['Beliveau', 'Jean Beliveau'], rarity: 'common' },
      { value: 'Maurice Richard', aliases: ['Richard', 'Rocket Richard', 'The Rocket'], rarity: 'common' },
      { value: 'Henri Richard', aliases: ['Pocket Rocket'], rarity: 'uncommon' },
      { value: 'Bob Gainey', aliases: ['Gainey'], rarity: 'uncommon' },
      { value: 'Saku Koivu', aliases: ['Koivu'], rarity: 'uncommon' },
      { value: 'Shea Weber', aliases: ['Weber'], rarity: 'uncommon' },
      { value: 'Yvan Cournoyer', aliases: ['Cournoyer', 'The Roadrunner'], rarity: 'rare' },
      { value: 'Guy Carbonneau', aliases: ['Carbonneau'], rarity: 'rare' }
    ],
    detail: 'Jean Béliveau captained the Canadiens from 1961 to 1971.'
  },
  {
    id: 'nhl-124',
    category: 'Players',
    prompt: 'Name a professional team Mark Messier played for in the NHL or WHA.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'common' },
      { value: 'Vancouver Canucks', aliases: ['Canucks', 'Vancouver'], rarity: 'uncommon' },
      { value: 'Cincinnati Stingers', aliases: ['Stingers', 'Cincinnati'], rarity: 'rare' },
      { value: 'Indianapolis Racers', aliases: ['Racers', 'Indianapolis'], rarity: 'legendary' }
    ],
    detail: 'Mark Messier played WHA games with the Indianapolis Racers and Cincinnati Stingers in 1978-79 before joining Edmonton.'
  },
];

