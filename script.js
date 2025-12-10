const letters = [
},
{
title: "Open when you miss me",
text: `Aww, mujhe bhi tumhari yaad aati hai. Close your eyes and picture the last time we laughed together. Hold that moment. I'm coming back to that memory too — hum jaldi phir se baat karenge. Until then, this hug is for you. 🤗`
},
{
title: "Open when you need a laugh",
text: `Ye lo—1) Why did the phone go to school? Because it wanted to be smarter — it had too many "contacts"! 😄\nOkay okay, lame joke, but I hope it warmed your face into a smile. Send me your worst joke and I'll beat it.`
},
{
title: "Open when you feel insecure",
text: `You're allowed to feel unsure. But remember: your care, your listening, your tiny kindnesses — ye sab rare hai. People feel safe around you. You matter. Always.`
},
{
title: "Open when you can't sleep",
text: `Count backwards from 100 slowly. Think of soft things — warm tea, a quiet street, a cozy corner. If your thoughts race, write three things you're grateful for. I'm right here if you want to text.`
},
{
title: "Open when you need motivation",
text: `You don't need to be perfect. One small step is still progress — ek page, ek conversation, one tiny habit. I believe in your consistency more than your speed. Go do one small thing; celebrate it.`
},
{
title: "Open when you want compliments",
text: `Ur my Chand. Your beauty is insane. You’re too gorgeous and pretty. Your eyes? Like the ocean. Your hair? Like a soft waterfall — wonderful. And your whole vibe? Just… effortlessly stunning.`
},
{
title: "Open when you're angry or upset",
text: `It's okay to be angry. Let it out in whatever way helps — cry, scribble, punch a pillow. I'm not judging. When you're ready, come to me… I’ll listen the way you deserve.`
},
{
title: "Open when you want to remember good times",
text: `Remember when we laughed on silly things and shared random stories? Those tiny silly moments are my favorite memories. Hold them close — they’re our softest chapters.`
},
{
title: "Open for reassurance",
text: `Hey, come here for a second. You're safe. You're not losing me. You're not too much. You're not hard to love. You're enough — more than enough. Even on days you doubt everything, I’m still choosing you, still rooting for you. Always.`
}
];


const lettersList = document.getElementById("lettersList");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");


letters.forEach((letter, index) => {
const box = document.createElement("div");
box.classList.add("letter-box");
box.textContent = letter.title;


box.addEventListener("click", () => {
popupTitle.textContent = letter.title;
popupText.textContent = letter.text;
popup.classList.remove("hidden");
});


lettersList.appendChild(box);
});


closePopup.addEventListener("click", () => {
popup.classList.add("hidden");
});