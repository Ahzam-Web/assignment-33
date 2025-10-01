//answer 1

function handleLinkClickAns1(){
    alert("Hello. This is the magic");
}

//answer 5
function handleDecreaseAns5(){
    var span = document.querySelector('.count-holder');
    var count = Number(span.textContent.trim());

    count--;

    document.querySelector('.count-holder').textContent = count;
}

function handleIncreaseAns5(){
    var span = document.querySelector('.count-holder');
    var count = Number(span.textContent.trim());

    count++;

    document.querySelector('.count-holder').textContent = count;
}




//answer 2
function handleReadLessAns2(){
    document.querySelector('.read-more').style.maxHeight = '100px';
    document.querySelector('.read-more').style.overflowY = 'hidden';

    document.querySelector('.readmore-p').style.display = '';
    document.querySelector('.readless-p').style.display = 'none';
}

function handleReadMoreAns2(){
    document.querySelector('.read-more').style.maxHeight = '1000px';
    document.querySelector('.read-more').style.overflowY = 'none';

    document.querySelector('.readmore-p').style.display = 'none';
    document.querySelector('.readless-p').style.display = '';
}