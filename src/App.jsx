import React from 'react';

const data = [
  {
    title: "Doa Sebelum Makan",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    latin: "Allahumma barik lana fima razaqtana waqina 'adzaban-nar",
    meaning: "Ya Allah, berkahilah rezeki yang Engkau anugerahkan kepada kami dan peliharalah kami dari siksa api neraka.",
    audio: "/audio/doa_makan.mp3"
  },
  {
    title: "Doa Sebelum Tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَبِاسْمِكَ أَمُوتُ",
    latin: "Bismikallahumma ahya wa bismika amuut",
    meaning: "Dengan nama-Mu ya Allah aku hidup dan dengan nama-Mu aku mati.",
    audio: "/audio/doa_tidur.mp3"
  },
  {
    title: "Surat Al-Ikhlas",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾",
    latin: "Qul huwallahu ahad. Allahush-shamad. Lam yalid wa lam yuulad. Wa lam yakun lahu kufuwan ahad.",
    meaning: "Katakanlah (Muhammad), Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.",
    audio: "/audio/al_ikhlas.mp3"
  },
  {
    title: "Surat Al-Kafirun",
    arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾ لَا أَعْبُدُ مَا تَعْبُدُونَ ﴿٢﴾ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٣﴾ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ﴿٤﴾ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٥﴾ لَكُمْ دِينُكُمْ وَلِيَ دِينِ ﴿٦﴾",
    latin: "Qul yaa ayyuhal kaafiruun. Laa a'budu maa ta'buduun. Walaa antum 'aabiduuna maa a'bud. Walaa ana 'aabidum maa 'abattum. Walaa antum 'aabiduuna maa a'bud. Lakum diinukum wa liya diin.",
    meaning: "Katakanlah (Muhammad), Wahai orang-orang kafir! Aku tidak akan menyembah apa yang kamu sembah. Dan kamu bukan penyembah Tuhan yang aku sembah. Dan aku tidak pernah menjadi penyembah apa yang kamu sembah. Dan kamu tidak pernah (pula) menjadi penyembah Tuhan yang aku sembah. Untukmu agamamu, dan untukku agamaku.",
    audio: "/audio/al_kafirun.mp3"
  }
];

export default function App() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-6">Aplikasi Doa & Surat Pendek</h1>
      {data.map((item, index) => (
        <div key={index} className="bg-white rounded-2xl shadow p-4 mb-4">
          <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
          <p className="text-2xl text-right mb-2">{item.arabic}</p>
          <p className="italic mb-2">{item.latin}</p>
          <p className="text-gray-600 mb-2">{item.meaning}</p>
          <audio controls className="w-full">
            <source src={item.audio} type="audio/mpeg" />
            Browser tidak mendukung pemutar audio.
          </audio>
        </div>
      ))}
    </div>
  );
}
