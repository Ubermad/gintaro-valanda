// Vedėjo replikos. Raktas = įrašo failo vardas (voice/h-<raktas>.mp3)
const PEOPLE = { Monica: ['Monica', 'Monika'], Efka: ['Efka', 'Efka'], Edgaras: ['Edgarai', 'Edgarai'], Dalia: ['Dalia', 'Dalia'] };
const LINES = {
 hello: ['Labas vakaras, Lietuva! Aš esu Gintaras Eteris, o čia „Gintaro valanda“!', 'Sveiki, mielieji! Mano ūsai sušukuoti, mano uodas pabudęs. Pradedam!', 'Tylos studijoje! Gintaras Eteris jau tiesioginiame eteryje!'],
 pick: ['Lenta tavo. Rinkis!', 'Rinkis temą! Drąsiau, čia ne dantistas.', 'Na, kur keliausim?', 'Kas toliau? Aš jau pasitempiau peteliškę.', 'Imk brangų! Gintaras juk ne iš mano kišenės.'],
 'topic-0': ['Lietuva!'], 'topic-1': ['Gyvūnai!'], 'topic-2': ['Skoniai!'], 'topic-3': ['Muzika!'],
 hard: ['Dėmesio! Čia jau sunkioji artilerija.', 'Prie šito klausimo prakaituoja net mano ūsai.', 'O šitas klausimas sveria daug.'],
 sure: ['Galutinis atsakymas?', 'Tikrai tikrai?', 'Ar prisieki mano ūsais?', 'Paskutinis žodis?', 'Fiksuojam?'],
 roll: ['Žiūrim...', 'Oi, kaip tylu studijoje...', 'Mano uodas sulaikė kvapą...', 'Režisieriau, būgnus!'],
 good: ['Teisingai!', 'Taaaip! Nuostabu!', 'Bravo! Plojam!', 'Fantastika! Uodas ploja sparnais!', 'Tikslu kaip laikrodis!', 'Genialu! Dedu gintarą ant stalo!'],
 bad: ['Oi, ne!', 'Deja, deja. Neteisingai.', 'Ne! Bet pasakyta labai įtikinamai.', 'Pro šalį! Kaip mano pirmoji santuoka.', 'Ajajai! Ne tas mygtukas.'],
 steal: ['Kas nori pavogti? Kelkit rankas!', 'Klausimas be šeimininko! Kas pirmas?', 'Vagių valanda! Greičiausias laimi!'],
 thief: ['Drąsu! Suklysi, sumokėsi pusę.', 'Vagis studijoje! Klausau atsakymo.'],
 none: ['Niekas? Teisingas atsakymas šviečia žaliai.', 'Tyla kaip muziejuje. Štai teisingas atsakymas.'],
 'tip-0': ['Mano uodas sako: A. Bet jam keturiasdešimt milijonų metų, gali ir pamiršti.', 'Rinkčiausi A. Bet aš ir šitą švarką pats rinkausi.'],
 'tip-1': ['Mano uodas sako: Bė. Bet jam keturiasdešimt milijonų metų, gali ir pamiršti.', 'Rinkčiausi Bė. Bet aš ir šitą švarką pats rinkausi.'],
 'tip-2': ['Mano uodas sako: Cė. Bet jam keturiasdešimt milijonų metų, gali ir pamiršti.', 'Rinkčiausi Cė. Bet aš ir šitą švarką pats rinkausi.'],
 'tip-3': ['Mano uodas sako: Dė. Bet jam keturiasdešimt milijonų metų, gali ir pamiršti.', 'Rinkčiausi Dė. Bet aš ir šitą švarką pats rinkausi.'],
 fifty: ['Du atsakymus išnešam iš studijos!'], crowd: ['Žiūrovai balsuoja! Kai kurie net pabudo.'], double: ['Dvigubas gintaras! Laikykitės kėdžių!'],
 end: ['Turime nugalėtoją! Gintaras keliauja į namus, o aš lieku čia, su uodu.'], tie: ['Lygiosios! Gintarą teks pjauti per pusę.'], bye: ['Su jumis buvo Gintaras Eteris. Labanakt, Lietuva!']
};
for (const [n, [v]] of Object.entries(PEOPLE)) { LINES['first-' + n] = [`Pradeda ${n}! ${v}, rinkis temą.`]; LINES['pick-' + n] = [`${v}, lenta tavo!`, `Na, ${v}, kur keliausim?`]; LINES['thief-' + n] = [`${n} sėlina prie gintaro! Klausau atsakymo.`]; LINES['end-' + n] = [`Laimi ${n}! Sveikinu! Visas gintaras tavo, o uodas lieka man.`]; }
// Tarimas balsui
const SPOKEN = t => t.replace(/Monica/g, 'Monika').replace(/[„“]/g, '');
if (typeof module !== 'undefined') module.exports = { LINES, SPOKEN };
