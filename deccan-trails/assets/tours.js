// Agency contact settings. Leave a value empty and the matching button or line stays hidden.
// whatsapp: country code and number with no spaces, e.g. '919876543210'.
window.SITE = {
  phone: '',
  whatsapp: '',
  email: '',
  address: '',
  instagram: '',
  facebook: '',
  youtube: '',
};

// Sample itineraries and prices for the prototype. Replace with the agency's real packages.
// Seasons and the month picks live at the bottom of this file.
window.TOUR_DETAILS = {
  kashmir: { getThere: 'Flight from Aurangabad to Srinagar with one stop', places: 'Srinagar, Gulmarg, Pahalgam, Sonmarg',
    days: [['Arrive in Srinagar','Transfer to your houseboat and take a sunset shikara ride on Dal Lake.'],['Mughal gardens','Nishat and Shalimar Bagh, then an evening in the old city.'],['Gulmarg','Ride the gondola towards Apharwat, where snow lasts into early summer.'],['Pahalgam','Drive through the Pampore saffron fields to the Lidder valley.'],['Aru and Betaab valleys','A slow day of meadows, pine forest and riverside walks.'],['Sonmarg','Day trip to the Thajiwas glacier, then back to Srinagar.'],['Fly home','Airport transfer and your flight back to Aurangabad.']],
    incl: ['Houseboat night and 3★ hotels','Breakfast and dinner','Private cab for sightseeing','Shikara ride'], excl: ['Flights or trains','Gondola and pony fees','Lunch'] },
  ladakh: { note: 'Leh sits at 11,500 ft, so the first day is kept free to adjust. Please tell us about any heart or lung condition before you book.', getThere: 'Flight to Leh with one stop, usually via Delhi', places: 'Leh, Nubra Valley, Pangong Lake',
    days: [['Arrive in Leh','A full rest day to adjust to 11,500 ft. This matters, so we keep it free.'],['Around Leh','Shanti Stupa, Leh Palace and the local market.'],['Khardung La to Nubra','Cross the high pass, then ride the Hunder sand dunes.'],['Nubra to Pangong','Diskit monastery, then the Shyok route to the lake.'],['Pangong to Leh','Sunrise on the water, then back over Chang La.'],['Monasteries','Thiksey and Hemis, plus the Indus and Zanskar confluence.'],['Fly home','Early airport transfer from Leh.']],
    incl: ['Hotels and a lakeside camp','Breakfast and dinner','Nubra and Pangong permits','Private SUV, oxygen on board'], excl: ['Flights','Monastery entry fees','Lunch'] },
  kerala: { getThere: 'Flight to Kochi with one stop', places: 'Kochi, Munnar, Thekkady, Alleppey',
    days: [['Arrive in Kochi','Fort Kochi, the Chinese fishing nets and a Kathakali show.'],['Drive to Munnar','Cheeyappara falls on the way up into the tea hills.'],['Munnar','Tea museum, Eravikulam park and Mattupetty dam.'],['Thekkady','Spice plantation walk and a Periyar lake boat ride.'],['Alleppey houseboat','Overnight on the backwaters with meals cooked on board.'],['Fly home','Transfer to Kochi airport.']],
    incl: ['3★ hotels and a private houseboat','Breakfast, all houseboat meals','Private cab throughout'], excl: ['Flights','Entry and show tickets','Lunch and dinner on land'] },
  manali: { getThere: 'Train or flight to Chandigarh', places: 'Shimla, Kufri, Manali, Solang',
    days: [['Chandigarh to Shimla','Pick-up and a scenic drive to the Mall Road.'],['Kufri and Shimla','Kufri viewpoints, Christ Church and the Ridge.'],['Shimla to Manali','Through the Kullu valley, with river rafting optional.'],['Solang and Atal Tunnel','Snow play or paragliding, depending on the season.'],['Old Manali','Hadimba temple, Vashisht hot springs and riverside cafés.'],['Back to Chandigarh','Long drive down for your onward journey.']],
    incl: ['3★ hotels','Breakfast and dinner','Private cab throughout'], excl: ['Train or flight to Chandigarh','Adventure activities','Lunch'] },
  goa: { getThere: 'Overnight train or a flight with one stop', places: 'North Goa, Old Goa, Panjim',
    days: [['Arrive in Goa','Check in at the resort, then sunset at the beach.'],['North Goa','Fort Aguada, Calangute, Baga and Anjuna.'],['Old Goa and Panjim','Basilica of Bom Jesus, Fontainhas and a Mandovi river cruise.'],['Head home','Free morning, then your transfer.']],
    incl: ['Beach resort stay','Breakfast','Airport or station transfers','River cruise'], excl: ['Flights or trains','Water sports','Lunch and dinner'] },
  andaman: { note: 'Ferries run to the weather. On a rough day we swap the island order so you never miss your flight home.', getThere: 'Flight to Port Blair with one stop, usually via Chennai', places: 'Port Blair, Havelock (Swaraj Dweep), Neil (Shaheed Dweep)',
    days: [['Port Blair','Corbyn’s Cove, then the Cellular Jail light and sound show.'],['Ferry to Havelock','Sunset at Radhanagar beach.'],['Elephant Beach','Snorkelling over the reef, with a free afternoon.'],['Neil Island','Bharatpur and Laxmanpur beaches and the natural rock bridge.'],['Back to Port Blair','Ferry return and a slow evening.'],['Fly home','Airport transfer.']],
    incl: ['Beach hotels','Breakfast','All ferry tickets','Snorkelling session'], excl: ['Flights','Scuba diving','Lunch and dinner'] },
  golden: { note: 'The Taj Mahal is closed on Fridays, so we plan your Agra day around that.', getThere: 'Direct flight or train to Delhi', places: 'Delhi, Agra, Jaipur',
    days: [['Arrive in Delhi','Transfer and a free evening at Connaught Place.'],['Old and New Delhi','Red Fort, Chandni Chowk, Qutub Minar and India Gate.'],['Drive to Agra','Agra Fort, then the Taj from Mehtab Bagh at sunset.'],['Taj Mahal at sunrise','Then Fatehpur Sikri on the way to Jaipur.'],['Jaipur','Amber Fort, Hawa Mahal and the City Palace.'],['Fly home','Transfer to Jaipur airport.']],
    incl: ['3★ hotels','Breakfast','Private AC cab','Local guide at the Taj'], excl: ['Flights or trains','Monument tickets','Lunch and dinner'] },
  rajasthan: { getThere: 'Flight to Jaipur with one stop', places: 'Jaipur, Jodhpur, Udaipur',
    days: [['Arrive in Jaipur','Check in and browse the Johari Bazaar.'],['Jaipur','Amber Fort, Hawa Mahal and Jantar Mantar.'],['Drive to Jodhpur','The Blue City, with a sunset at Toorji’s step-well.'],['Jodhpur','Mehrangarh Fort and Jaswant Thada.'],['Ranakpur to Udaipur','The marble Jain temples on the way.'],['Udaipur','City Palace and a Lake Pichola boat ride.'],['Fly home','Transfer to Udaipur airport.']],
    incl: ['Heritage-style hotels','Breakfast','Private AC cab','Lake Pichola boat ride'], excl: ['Flights','Monument tickets','Lunch and dinner'] },
  kashi: { getThere: 'Train or flight to Varanasi', places: 'Varanasi, Prayagraj, Ayodhya',
    days: [['Arrive in Varanasi','Evening Ganga aarti at Dashashwamedh Ghat.'],['Kashi','Dawn boat ride, Kashi Vishwanath darshan and Sarnath.'],['Prayagraj','Holy dip at the Triveni Sangam.'],['Ayodhya','Shri Ram Mandir darshan and the Saryu aarti.'],['Head home','Transfer to Ayodhya or Lucknow.']],
    incl: ['Clean, temple-side hotels','Pure-veg breakfast and dinner','Private cab','Sunrise boat ride'], excl: ['Trains or flights','Special darshan fees','Lunch'] },
  kedarnath: { note: 'Temple doors open in late April or early May and close around Diwali, on dates announced each year. Yatra registration with the Uttarakhand government is compulsory, and we do it for you.', getThere: 'Flight to Dehradun with one stop', places: 'Haridwar, Guptkashi, Kedarnath, Badrinath',
    days: [['Haridwar','Evening Ganga aarti at Har Ki Pauri.'],['Drive to Guptkashi','Along the Mandakini, through Devprayag and Rudraprayag.'],['Kedarnath','Trek, pony or helicopter up, then darshan and a night near the temple.'],['Back to Guptkashi','Descend and rest. We keep this day easy.'],['Badrinath','Drive via Joshimath for evening darshan.'],['Mana village','The last village before Tibet, then down to Rudraprayag.'],['Rishikesh and home','Laxman Jhula, then transfer to Dehradun.']],
    incl: ['Hotels and guesthouses','Pure-veg breakfast and dinner','Yatra registration help','Private cab'], excl: ['Flights','Pony or helicopter','Lunch'] },
  meghalaya: { getThere: 'Flight to Guwahati with one stop', places: 'Shillong, Cherrapunji, Nongriat, Dawki',
    days: [['Guwahati to Shillong','Stop at Umiam Lake on the way up.'],['Cherrapunji','Nohkalikai Falls, Seven Sisters and Mawsmai cave.'],['Nongriat','Trek down about 3,000 steps to the double-decker root bridge.'],['Mawlynnong and Dawki','Asia’s cleanest village and the clear Umngot river.'],['Shillong','Elephant Falls, Ward’s Lake and Police Bazaar.'],['Fly home','Drive to Guwahati airport.']],
    incl: ['3★ hotels','Breakfast and dinner','Private cab','Local trek guide'], excl: ['Flights','Boat ride at Dawki','Lunch'] },
  ajanta: { title: 'Ajanta & Ellora Caves', tag: 'Close to home', dur: '2 days', price: 4999, getThere: 'Pick-up from your home, hotel, station or IXU airport', places: 'Ellora, Grishneshwar, Daulatabad, Ajanta',
    note: 'Ellora is closed on Tuesdays and Ajanta on Mondays, so we plan your dates around that.',
    days: [['Ellora and Grishneshwar','The Kailasa temple, the rock-cut caves and Grishneshwar Jyotirlinga, with Daulatabad Fort on the way back.'],['Ajanta','A 100 km drive to the horseshoe gorge and its 2,000-year-old murals, home by evening.']],
    incl: ['AC cab and driver','One night in Aurangabad','Pick-up and drop'], excl: ['ASI entry tickets','Guide, on request','Meals'] },
  city: { tag: 'Close to home', getThere: 'Pick-up from your home, hotel, station or IXU airport', places: 'Bibi Ka Maqbara, Panchakki, Daulatabad Fort',
    days: [['Aurangabad in a day','Bibi Ka Maqbara, the Panchakki water mill, a Paithani weaving workshop and the climb up Daulatabad Fort.']],
    incl: ['AC cab and driver','Pick-up and drop'], excl: ['Entry tickets','Guide, on request','Meals'] },
};
window.EXTRA_TOURS = [
  { id: 'meghalaya', cat: 'mountains', title: 'Meghalaya Living Roots', dur: '6 days', price: 29999, img: '1742494267580-e026d3737f65', tag: 'In the film above' },
];

// When to go. Checked against Holidify, Thrillophilia and MakeMyTrip best-time pages (November 2026).
// peak = at its best, good = worth going, off = [[months], why not]. Every month sits in exactly one group.
// pace: Easy, Moderate or Challenging (see PACE below).
window.SEASONS = {
  kashmir:   { peak: [4,5,6,9,10], good: [3,7,8,11,12,1,2], off: [], text: 'Apr to Jun and Sep to Oct, snow Dec to Feb', pace: 'Easy' },
  ladakh:    { peak: [6,7,9], good: [5,8,10], off: [[[11,12,1,2,3,4], 'high passes snowed in, nights far below zero']], text: 'Jun to Sep', pace: 'Moderate' },
  kerala:    { peak: [11,12,1,2], good: [8,9,10,3], off: [[[4,5], 'hot and sticky on the backwaters'], [[6,7], 'heaviest monsoon, hill roads slip']], text: 'Nov to Feb, also Sep, Oct and Mar', pace: 'Easy' },
  manali:    { peak: [4,5,6,12,1], good: [2,3,10,11], off: [[[7,8,9], 'monsoon landslides on the highway']], text: 'Apr to Jun, snow Dec to Feb', pace: 'Easy' },
  goa:       { peak: [11,12,1,2], good: [10,3], off: [[[4,5], 'hot and humid'], [[6,7,8,9], 'monsoon, beaches shut for swimming']], text: 'Nov to Feb', pace: 'Easy' },
  andaman:   { peak: [12,1,2], good: [10,11,3,4], off: [[[5,6,7,8,9], 'monsoon seas, ferries often cancelled']], text: 'Oct to Apr, best Dec to Feb', pace: 'Easy' },
  golden:    { peak: [11,12,1,2], good: [3,9,10], off: [[[4,5,6], 'heat above 40°C'], [[7,8], 'humid monsoon']], text: 'Oct to Mar', pace: 'Easy' },
  rajasthan: { peak: [11,12,1,2], good: [3,9,10], off: [[[4,5,6], 'desert heat above 40°C'], [[7,8], 'humid monsoon']], text: 'Oct to Mar', pace: 'Easy' },
  kashi:     { peak: [11,12,1,2], good: [3,10], off: [[[4,5,6], 'heat up to 45°C'], [[7,8,9], 'the Ganga floods the ghats']], text: 'Oct to Mar', pace: 'Easy' },
  kedarnath: { peak: [5,6,9,10], good: [], off: [[[7,8], 'monsoon landslides on the route'], [[11,12,1,2,3,4], 'temple closed for winter']], text: 'May to Jun, Sep to Oct', pace: 'Challenging' },
  meghalaya: { peak: [10,11,3,4], good: [9,12,1,2,5], off: [[[6,7,8], 'the wettest months on earth, slippery trails']], text: 'Oct to May', pace: 'Moderate' },
  ajanta:    { peak: [7,8,9,11,12,1], good: [6,10,2,3], off: [[[4,5], 'above 40°C in the gorge']], text: 'Jun to Mar, greenest Jul to Sep', pace: 'Easy' },
  city:      { peak: [7,8,9,11,12,1], good: [6,10,2,3], off: [[[4,5], 'above 40°C by midday']], text: 'Jun to Mar, greenest Jul to Sep', pace: 'Easy' },
};
window.PACE = {
  Easy: 'Mostly by car, with short walks. Fine for children and parents.',
  Moderate: 'One or two demanding days, such as high altitude or long flights of steps.',
  Challenging: 'A long uphill walk at altitude. A pony, palki or helicopter can replace it.',
};

// Our three picks for each month, each with the reason that month is special.
window.MONTH_PICKS = {
  1:  [['kashmir', 'Gulmarg under deep snow, with skiing and the gondola', '1753541042288-fb3c415d1687'], ['rajasthan', 'Kites fill the sky over Jaipur for Makar Sankranti on 14 January'], ['manali', 'Fresh snow at Solang and the Manali Winter Carnival', '1677820915317-b5e5174c1f7a']],
  2:  [['goa', 'Goa Carnival parades, usually held in February'], ['golden', 'Taj Mahotsav crafts and food fair in Agra, 18 to 27 February'], ['kashi', 'Cool, clear dawns for the boat ride on the Ganga']],
  3:  [['andaman', 'Calm, clear water and fewer crowds than December'], ['kashi', 'Holi on the ghats of Varanasi, usually in March', '1727841008965-a0949a8762b1'], ['ajanta', 'The last cool weeks at the caves before summer']],
  4:  [['kashmir', 'Asia\u2019s largest tulip garden in full bloom in Srinagar', '1649630182802-cb4082f67028'], ['manali', 'Apple blossom in the Kullu valley as the summer season opens'], ['meghalaya', 'Shad Suk Mynsiem, the Khasi spring dance festival']],
  5:  [['kedarnath', 'Temple doors open for the season in late April or early May', '1712733900711-d0b929d0d7cc'], ['kashmir', 'Mughal gardens in bloom and the road to Sonmarg open', '1741773383267-e6f5c2ba3f4a'], ['ladakh', 'The season opens in late May as the lakes thaw']],
  6:  [['ladakh', 'Every high pass open and long, dry days', '1741416075697-edc2a63aa226'], ['manali', 'Rohtang open and 25°C days while the plains bake'], ['kedarnath', 'Pleasant 15°C days on the trek before the monsoon']],
  7:  [['ladakh', 'Dry and sunny in the rain shadow while India gets the monsoon', '1624890240392-da0b1aa01c90'], ['ajanta', 'The Saptakund falls run again below the Ajanta caves'], ['kashmir', 'Pahalgam meadows at their greenest', '1716099934086-d64a79d43297']],
  8:  [['kerala', 'The Nehru Trophy snake boat race at Alleppey, second Saturday of August', '1667413445864-d0c1efbb7b55'], ['city', 'Cooler monsoon days for the Daulatabad Fort climb', '1628490238174-519766ee977d'], ['ladakh', 'The last full month of the Ladakh season', '1606857090627-27ca46667290']],
  9:  [['kedarnath', 'The yatra restarts after the rains, with shorter queues', '1617860931879-19d32ec9912d'], ['kashmir', 'Apple harvest season and the first gold on the chinar trees', '1680223198255-79547edecc9e'], ['ladakh', 'Clear skies and thinner crowds at Pangong']],
  10: [['meghalaya', 'Waterfalls still full after the rains, under clear skies', '1637043765564-a071ff91a09f'], ['kedarnath', 'The last weeks before the doors close near Diwali', '1712733900711-d0b929d0d7cc'], ['rajasthan', 'Jodhpur RIFF, the folk music festival at Mehrangarh Fort', '1676094259695-ae66ba12ab8a']],
  11: [['kashi', 'Dev Deepawali, lakhs of diyas on the ghats, usually in November'], ['meghalaya', 'Cherry blossoms across Shillong'], ['kerala', 'The monsoon is over and Munnar\u2019s tea hills are green']],
  12: [['goa', 'Christmas lights and New Year by the sea'], ['kerala', 'The Cochin Carnival in Fort Kochi in the last week of December', '1590123717647-de5b78ed762e'], ['andaman', 'The dry season begins with calm seas']],
};

// Weekend and regional trips around Maharashtra. Sample prices, replace with the agency's.
window.EXTRA_TOURS.push(
  { id: 'shirdi',       cat: 'maharashtra', title: 'Shirdi & Shani Shingnapur',  dur: '2 days', price: 4499,  img: '1688501174975-5eda18c984dd', tag: 'Pilgrimage' },
  { id: 'lonavala',     cat: 'maharashtra', title: 'Lonavala & Khandala Weekend', dur: '3 days', price: 8999,  img: '1663089555977-35842f16da8a', tag: 'Monsoon favourite' },
  { id: 'mahabaleshwar', cat: 'maharashtra', title: 'Mahabaleshwar & Panchgani',  dur: '3 days', price: 10999, img: '1579609424835-16beba97e3c2', tag: 'Strawberry season' },
  { id: 'konkan',       cat: 'maharashtra', title: 'Konkan Coast Escape',         dur: '4 days', price: 13999, img: '1634965078396-9a74038cba9f', tag: 'Beaches' },
);
Object.assign(window.TOUR_DETAILS, {
  shirdi: { getThere: 'Pick-up from your home, hotel, station or IXU airport', places: 'Shirdi, Shani Shingnapur',
    note: 'Darshan queues are longest on Thursdays, weekends and festivals, so we plan a quieter slot and can book darshan passes on the Sansthan website for you.',
    days: [['Aurangabad to Shirdi', 'A three hour drive, then darshan at the Samadhi Mandir, Dwarkamai and Chavadi, with the evening aarti if you wish.'], ['Shani Shingnapur and home', 'The early Kakad aarti for those who want it, then Shani Shingnapur, the village without doors, and home by evening.']],
    incl: ['AC cab and driver', 'One night in Shirdi, 3★ hotel', 'Breakfast'], excl: ['Darshan and aarti passes', 'Lunch and dinner', 'Donations and puja'] },
  lonavala: { getThere: 'AC cab from Aurangabad, about six hours via Pune', places: 'Lonavala, Khandala, Karla, Lohagad',
    note: 'Monsoon weekends at Bhushi Dam get very crowded, so we plan weekday visits where we can. Lohagad is a climb of about 45 minutes and easy to skip.',
    days: [['Drive to Lonavala', 'Leave Aurangabad in the morning, lunch on the way, then sunset at Tiger Point.'], ['Karla caves and Lohagad', 'The 2,000-year-old Karla chaitya, the climb up Lohagad Fort and an evening at Bhushi Dam.'], ['Khandala and home', 'Duke\u2019s Nose and Rajmachi viewpoints, chikki shopping, then the drive back.']],
    incl: ['AC cab and driver', 'Two nights in a 3★ resort', 'Breakfast and dinner'], excl: ['Entry tickets', 'Lunch', 'Adventure activities'] },
  mahabaleshwar: { getThere: 'AC cab from Aurangabad, about seven hours via Pune', places: 'Mahabaleshwar, Panchgani, Pratapgad',
    note: 'Strawberry season runs from about December to March.',
    days: [['Drive to Mahabaleshwar', 'Via Pune and Wai, then an evening boat ride on Venna Lake.'], ['Viewpoints and Pratapgad', 'Arthur\u2019s Seat and Elephant\u2019s Head point in the morning, then Pratapgad Fort, built by Shivaji Maharaj.'], ['Panchgani and home', 'Table Land and Sydney Point, a strawberry farm in season, then the drive back.']],
    incl: ['AC cab and driver', 'Two nights in a 3★ hotel', 'Breakfast and dinner'], excl: ['Entry and boating tickets', 'Lunch', 'Horse rides'] },
  konkan: { getThere: 'AC cab from Aurangabad, a full day on the road', places: 'Ganpatipule, Jaigad, Ratnagiri',
    note: 'April and May bring Alphonso mango season in Ratnagiri, though the coast is hot and humid by then.',
    days: [['Drive to Ganpatipule', 'A full day through the Sahyadri ghats, arriving for sunset on the beach.'], ['Ganpatipule', 'Morning darshan at the Swayambhu Ganpati temple on the shore, then a slow beach day and a Konkani thali.'], ['Jaigad and Ratnagiri', 'Jaigad Fort above the sea, then Thibaw Palace and Ratnadurg Fort in Ratnagiri.'], ['Drive home', 'Leave after breakfast, home by night.']],
    incl: ['AC cab and driver', 'Three nights in beach hotels', 'Breakfast and dinner'], excl: ['Entry tickets', 'Water sports', 'Lunch'] },
});
Object.assign(window.SEASONS, {
  shirdi:        { peak: [10,11,12,1,2], good: [3,6,7,8,9], off: [[[4,5], 'above 40°C, long queues in the sun']], text: 'Oct to Feb, open all year', pace: 'Easy' },
  lonavala:      { peak: [7,8,9], good: [6,10,11,12,1,2], off: [[[3,4,5], 'dry and hazy, the waterfalls stop']], text: 'Jul to Sep for the monsoon, Oct to Feb for clear views', pace: 'Easy' },
  mahabaleshwar: { peak: [12,1,2,4,5], good: [10,11,3], off: [[[6,7,8,9], 'one of the wettest places in India, viewpoints close']], text: 'Dec to Feb for strawberries, Apr to May to escape the heat', pace: 'Easy' },
  konkan:        { peak: [11,12,1,2], good: [10,3,4,5], off: [[[6,7,8,9], 'monsoon seas, beaches shut for swimming']], text: 'Nov to Feb, Apr to May for mangoes', pace: 'Easy' },
});
