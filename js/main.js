let rowOne=document.querySelector('.game .row.one')
let rowTwo=document.querySelector('.game .row.two')
let rowThree=document.querySelector('.game .row.three')
let rowFour=document.querySelector('.game .row.four')
let rowFive=document.querySelector('.game .row.five')
let rowSix=document.querySelector('.game .row.six')
let submit=document.querySelector('.footer .submit')
let backspace=document.querySelector('.fa-backspace')
let next=document.querySelector('.next')
let header=document.querySelector('header')
let rowOneLetter=document.querySelector('.letter .row-one')
let rowTwoLetter=document.querySelector('.letter .row-two')
let rowThreeLetter=document.querySelector('.letter .row-three')
let rowsletter=[rowOneLetter,rowTwoLetter,rowThreeLetter]

let rows=[rowOne,rowTwo,rowThree,rowFour,rowFive,rowSix];
let parentButton=document.querySelector('.parent-letter')
let i=0,j=0,level=0,pass=false,move=false,wordPlayere='',
words=['منشار','ثعلب','غزال','قطة','ساعة','ملعقة','عيون','مطبخ'
    ,'نهر','حقيبة','تفاح','سيارة','مطار','اسود']
if(localStorage.getItem('levelGuessArabic')){
    level=localStorage.getItem('levelGuessArabic')
}else{
    level=0
    localStorage.setItem('levelGuessArabic',level)
}
let len=words[level].length
rows.forEach((e)=>{
    let end=e.children.length-len
    for(let i=0;i<end;i++){
        e.removeChild(e.firstElementChild)  
    }
})
header.textContent=`${+level + 1} المرحلة`

function isletter(letter){
    if(letter.length>1)
        return false
    return letter>='ا'&& letter<='ي'
}
function checkSimilar(word,i){
    let similar=[],match=[]
    Array.from(word).map((e1,ind1)=>{
        Array.from(words[level]).forEach((e2,ind2)=>{
            if(e1===e2){
                if(ind1===ind2){
                    rows[i].children[ind1].classList.replace('gray','green')
                    match.push(e1)
                }else{
                    rows[i].children[ind1].classList.replace('gray','yelow')
                    similar.push(e1)
                    
                }
            }
        })
    })
    //prfer not use the letter not in current word

    let find=false
    Array.from(word).forEach((e)=>{
      for(let k=0;k<rowsletter.length;k++){
        for(let l=0;l<rowsletter[k].children.length;l++){
           if(rowsletter[k].children[l].textContent===e){
                if(match.some(ele=>ele===e)){
                    rowsletter[k].children[l].classList.add('green')
                }
                else if(similar.some(ele=>ele===e)){
                    rowsletter[k].children[l].classList.add('yelow')
                }
                else{
                    rowsletter[k].children[l].classList.add('gray')
                }
                break
           }
        }
        if(find) {
            find=false;
            break
        }
      }

    })
}
//check if the word is correct


async function check(row){
    let word='',wordList=[]
    //colect the word of the player
    Array.from(row.children).map((e)=>{
        word+=e.textContent
        return e
    })
    const response= fetch('/words/five_letter_common_Arabic_words.txt');
    response.then(response=>response.text())
    .then(text=>{
        wordList=text.split('\n').map(w=>w.trim().toLowerCase())
        
        if(words[level]===word){
            submit.classList.add('green')
            pass=true;
        }
        else if(wordList.some((w)=>w===word)){
            wordPlayere=word
            move=true;
            submit.classList.add('green')
            
        }
        else {
            submit.classList.add('red')
            submit.textContent=' ليست كلمة'
    }
    })
 
}

//click on button have a letter
parentButton.addEventListener('click',(e)=>{
    if(e.target.tagName==='BUTTON'){
        if(j<rows[i].children.length)
        {
            rows[i].children[j].innerHTML=e.target.textContent
            rows[i].children[j++].classList.add('gray')

            if(j>=rows[i].children.length)
            {
                check(rows[i])
            }
        }
       
            
    }
})

document.body.addEventListener('keydown',(e)=>{
    if(isletter(e.key)){
         if(j<rows[i].children.length)
        {
            rows[i].children[j].innerHTML=e.key
            rows[i].children[j++].classList.add('gray')
            if(j>=rows[i].children.length)
            {
                check(rows[i],i)
            }
        }}
})
//when player need to remove letter
backspace.addEventListener('click',()=>{
    if(!pass){
        if(j===rows[i].children.length )
        {
            submit.classList.remove('red')
            submit.textContent='تأكيد'
        } 
          if(j>0){
            j--
            rows[i].children[j].textContent=""
            rows[i].children[j].classList.remove('gray')
        } else if(j==0){
            rows[i].children[j].textContent=""
            rows[i].children[j].classList.remove('gray')
        }
    }
    
})
document.body.addEventListener('keydown',(e)=>{
    if(e.key==='Backspace'&& !pass){
        if(j===rows[i].children.length)
        {
            submit.classList.remove('red')
            submit.textContent='التالي'
        }     
        if(j>0){
            j--;
            rows[i].children[j].textContent=""
            rows[i].children[j].classList.remove('gray')
        } else if(j===0){
            rows[i].children[j].textContent=""
            rows[i].children[j].classList.remove('gray') 
        }
    }
})

submit.addEventListener('click',()=>{
    if(pass){
        submit.classList.add('green')
        Array.from(rows[i].children).map((div)=>{
            div.classList.replace('gray','green')
            return div
        })
        next.classList.add('green')
    }
    else if(move){
        move=false
        i++;j=0;
        if(i===rows.length){
            alert(`انتهت المحاولات الحل هو`+" : "+words[level])
            pass=true
            next.classList.add('green')
        }else{
            checkSimilar(wordPlayere,i-1)
            submit.classList.remove('green')

        }
    }
})
document.body.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'){
        if(pass){
            submit.classList.add('green')
            Array.from(rows[i].children).map((div)=>{
                div.classList.replace('gray','green')
                return div
            })
            next.classList.add('green')
        }
        else if(move){
            move=false
            i++;j=0;
            if(i===rows.length){
                alert(` انتهت المحاولات الحل هو`+" : "+words[level])
                pass=true
                next.classList.add('green')
            }else{
                checkSimilar(wordPlayere,i-1)
                submit.classList.remove('green')
            }
    }}
})
next.addEventListener('click',()=>{
    submit.classList.remove('green')
    next.classList.remove('green')
    level++;
    localStorage.setItem('levelGuessArabic',level)
    location.reload()
})
document.body.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'&&next.classList.contains('green')){
        submit.classList.remove('green')
        next.classList.remove('green')
        level++;
        localStorage.setItem('levelGuessArabic',level)
        location.reload()
    }
   
})