const characters = [..."甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥"];
const readings = "Jiǎ Yǐ Bǐng Dīng Wù Jǐ Gēng Xīn Rén Guǐ Zǐ Chǒu Yín Mǎo Chén Sì Wǔ Wèi Shēn Yǒu Xū Hài".split(" ");
const pronunciation = new Map(characters.map((char,index)=>[char,readings[index]]));
export function pillarReading(pair){
  return [...pair].map(char=>pronunciation.get(char)||char).join(" ");
}
