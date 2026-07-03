const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

const diseases = [
{
name:"জ্বর",
keywords:["জ্বর","fever","গা গরম"],
answer:`👨‍⚕️ <b>জ্বর</b><br><br>
• প্রচুর পানি পান করুন।<br>
• বিশ্রাম নিন।<br>
• ৩ দিনের বেশি জ্বর থাকলে চিকিৎসকের পরামর্শ নিন।`
},

{
name:"সর্দি",
keywords:["সর্দি","cold","নাক বন্ধ"],
answer:`👨‍⚕️ <b>সর্দি</b><br><br>
• গরম পানি পান করুন।<br>
• বিশ্রাম নিন।<br>
• শ্বাসকষ্ট হলে হাসপাতালে যান।`
},
{
name:"কাশি",
keywords:["কাশি","cough"],
answer:`👨‍⚕️ <b>কাশি</b><br><br>
• গরম পানি পান করুন।<br>
• ২ সপ্তাহের বেশি থাকলে চিকিৎসকের পরামর্শ নিন।`
},
{
name:"ডেঙ্গু",
keywords:["ডেঙ্গু","dengue"],
answer:`👨‍⚕️ <b>ডেঙ্গু</b><br><br>
• প্রচুর তরল পান করুন।<br>
• রক্তপাত হলে দ্রুত হাসপাতালে যান।`
},
{
name:"টাইফয়েড",
keywords:["টাইফয়েড","typhoid"],
answer:`👨‍⚕️ <b>টাইফয়েড</b><br><br>
• ডাক্তারের পরামর্শ অনুযায়ী পরীক্ষা করুন।<br>
• পর্যাপ্ত বিশ্রাম নিন।`
},
{
name:"মাথাব্যথা",
keywords:["মাথাব্যথা","headache"],
answer:`👨‍⚕️ <b>মাথাব্যথা</b><br><br>
• বিশ্রাম নিন।<br>
• পর্যাপ্ত পানি পান করুন।`
},
{
name:"ডায়রিয়া",
keywords:["ডায়রিয়া","diarrhea","পাতলা পায়খানা"],
answer:`👨‍⚕️ <b>ডায়রিয়া</b><br><br>
• ওআরএস পান করুন।<br>
• প্রচুর পানি পান করুন।<br>
• রক্ত গেলে দ্রুত হাসপাতালে যান।`
},
{
name:"গ্যাস্ট্রিক",
keywords:["গ্যাস্ট্রিক","gastric","অ্যাসিডিটি"],
answer:`👨‍⚕️ <b>গ্যাস্ট্রিক</b><br><br>
• ঝাল ও তৈলাক্ত খাবার এড়িয়ে চলুন।<br>
• সময়মতো খাবার খান।`
},
{
name:"ফুড পয়জনিং",
keywords:["ফুড পয়জনিং","food poisoning","বমি"],
answer:`👨‍⚕️ <b>ফুড পয়জনিং</b><br><br>
• প্রচুর পানি পান করুন।<br>
• ওআরএস পান করুন।`
},
{
name:"এলার্জি",
keywords:["এলার্জি","allergy","চুলকানি"],
answer:`👨‍⚕️ <b>এলার্জি</b><br><br>
• এলার্জির কারণ এড়িয়ে চলুন।<br>
• শ্বাসকষ্ট হলে দ্রুত হাসপাতালে যান।`
},
{
name:"ফ্লু",
keywords:["ফ্লু","flu","influenza"],
answer:`👨‍⚕️ <b>ফ্লু</b><br><br>
• বিশ্রাম নিন<br>
• প্রচুর পানি পান করুন<br>
• জ্বর বেশি হলে চিকিৎসকের পরামর্শ নিন`
},
{
name:"গলা ব্যথা",
keywords:["গলা ব্যথা","sore throat","গলা"],
answer:`👨‍⚕️ <b>গলা ব্যথা</b><br><br>
• গরম লবণ পানি দিয়ে গার্গল করুন<br>
• গরম পানি পান করুন`
},
{
name:"টনসিল",
keywords:["টনসিল","tonsil","tonsillitis"],
answer:`👨‍⚕️ <b>টনসিল</b><br><br>
• গরম পানিতে গার্গল করুন<br>
• জ্বর থাকলে চিকিৎসকের পরামর্শ নিন`
},
{
name:"শ্বাসকষ্ট",
keywords:["শ্বাসকষ্ট","শ্বাস নিতে কষ্ট","breathing problem"],
answer:`👨‍⚕️ <b>শ্বাসকষ্ট</b><br><br>
• বিশ্রাম নিন<br>
• তীব্র হলে দ্রুত হাসপাতালে যান`
},
{
name:"হাঁপানি",
keywords:["হাঁপানি","asthma"],
answer:`👨‍⚕️ <b>হাঁপানি</b><br><br>
• ইনহেলার থাকলে ব্যবহার করুন<br>
• শ্বাসকষ্ট বাড়লে হাসপাতালে যান`
},
{
name:"বমি",
keywords:["বমি","vomit","vomiting"],
answer:`👨‍⚕️ <b>বমি</b><br><br>
• অল্প অল্প করে পানি পান করুন<br>
• ওআরএস পান করুন`
},
{
name:"বমি বমি ভাব",
keywords:["বমি বমি","nausea"],
answer:`👨‍⚕️ <b>বমি বমি ভাব</b><br><br>
• হালকা খাবার খান<br>
• পর্যাপ্ত বিশ্রাম নিন`
},
{
name:"মাইগ্রেন",
keywords:["মাইগ্রেন","migraine"],
answer:`👨‍⚕️ <b>মাইগ্রেন</b><br><br>
• অন্ধকার ও শান্ত স্থানে বিশ্রাম নিন<br>
• পর্যাপ্ত পানি পান করুন`
},
{
name:"দাঁতের ব্যথা",
keywords:["দাঁতের ব্যথা","toothache","tooth pain"],
answer:`👨‍⚕️ <b>দাঁতের ব্যথা</b><br><br>
• মুখ পরিষ্কার রাখুন<br>
• দ্রুত ডেন্টিস্টের কাছে যান`
},
{
name:"কানের ব্যথা",
keywords:["কানের ব্যথা","ear pain","earache"],
answer:`👨‍⚕️ <b>কানের ব্যথা</b><br><br>
• কান খোঁচাবেন না<br>
• ব্যথা বাড়লে চিকিৎসকের কাছে যান`
},
{
name:"চোখ ওঠা",
keywords:["চোখ ওঠা","conjunctivitis","pink eye"],
answer:`👨‍⚕️ <b>চোখ ওঠা</b><br><br>
• চোখ পরিষ্কার রাখুন<br>
• তোয়ালে আলাদা ব্যবহার করুন`
},
{
name:"ত্বকের সংক্রমণ",
keywords:["ত্বকের সংক্রমণ","skin infection"],
answer:`👨‍⚕️ <b>ত্বকের সংক্রমণ</b><br><br>
• আক্রান্ত স্থান পরিষ্কার রাখুন<br>
• প্রয়োজনে চিকিৎসকের পরামর্শ নিন`
},
{
name:"ফাঙ্গাল ইনফেকশন",
keywords:["ফাঙ্গাল","fungal","দাদ"],
answer:`👨‍⚕️ <b>ফাঙ্গাল ইনফেকশন</b><br><br>
• স্থান শুকনো রাখুন<br>
• চিকিৎসকের পরামর্শ অনুযায়ী ওষুধ ব্যবহার করুন`
},
{
name:"কোষ্ঠকাঠিন্য",
keywords:["কোষ্ঠকাঠিন্য","constipation"],
answer:`👨‍⚕️ <b>কোষ্ঠকাঠিন্য</b><br><br>
• বেশি পানি পান করুন<br>
• আঁশযুক্ত খাবার খান`
},
{
name:"পাইলস",
keywords:["পাইলস","অর্শ","piles","hemorrhoids"],
answer:`👨‍⚕️ <b>পাইলস</b><br><br>
• কোষ্ঠকাঠিন্য এড়িয়ে চলুন<br>
• রক্তপাত হলে চিকিৎসকের কাছে যান`
},
{
name:"ইউটিআই",
keywords:["ইউটিআই","uti","প্রস্রাবে জ্বালাপোড়া"],
answer:`👨‍⚕️ <b>ইউটিআই</b><br><br>
• প্রচুর পানি পান করুন<br>
• চিকিৎসকের পরামর্শ নিন`
},
{
name:"কোমর ব্যথা",
keywords:["কোমর ব্যথা","back pain"],
answer:`👨‍⚕️ <b>কোমর ব্যথা</b><br><br>
• ভারী কাজ এড়িয়ে চলুন<br>
• বিশ্রাম নিন`
},
{
name:"জয়েন্টে ব্যথা",
keywords:["জয়েন্টে ব্যথা","joint pain"],
answer:`👨‍⚕️ <b>জয়েন্টে ব্যথা</b><br><br>
• আক্রান্ত স্থানে বিশ্রাম দিন<br>
• ব্যথা বেশি হলে চিকিৎসকের পরামর্শ নিন`
},
{
name:"পেশীর ব্যথা",
keywords:["পেশীর ব্যথা","muscle pain"],
answer:`👨‍⚕️ <b>পেশীর ব্যথা</b><br><br>
• বিশ্রাম নিন<br>
• পর্যাপ্ত পানি পান করুন`
},
{
name:"সাইনুসাইটিস",
keywords:["সাইনাস","সাইনুসাইটিস","sinusitis"],
answer:`👨‍⚕️ <b>সাইনুসাইটিস</b><br><br>
• গরম ভাপ নিন<br>
• ব্যথা বা জ্বর বাড়লে চিকিৎসকের পরামর্শ নিন`
}
];

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(e){
    if(e.key==="Enter" && !e.shiftKey){
        e.preventDefault();
        sendMessage();
    }
});

function sendMessage(){

    const text = userInput.value.trim();

    if(text==="") return;

    chatBox.innerHTML += `
    <div class="user-message">
        👤 ${text}
    </div>
    `;

    let found = false;

    for(const disease of diseases){

        for(const key of disease.keywords){

            if(text.toLowerCase().includes(key.toLowerCase())){

                chatBox.innerHTML += `
                <div class="bot-message">
                    ${disease.answer}
                </div>
                `;

                found = true;
                break;
            }

        }

        if(found) break;

    }

    if(!found){

        chatBox.innerHTML += `
        <div class="bot-message">
            👨‍⚕️ দুঃখিত, এই রোগটি এখনও আমার অফলাইন ডাটাবেজে নেই।<br><br>
            অনুগ্রহ করে অন্যভাবে লিখুন বা একজন নিবন্ধিত চিকিৎসকের পরামর্শ নিন।
        </div>
        `;

    }

    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

}