const element = document.querySelector('.element');

  document.getElementById('btn1').addEventListener('click', () => {
    element.style.width = '200px';
    element.style.height = '150px';
  });

  document.getElementById('btn2').addEventListener('click', () => {
    element.classList.add('red', 'border', 'rounded');
  });

  document.getElementById('btn3').addEventListener('click', () => {
    const classes = ['red', 'border', 'rounded'];

    const randomClass = classes[Math.floor(Math.random() * classes.length)];
    element.classList.remove(randomClass);

    console.log('Удален класс:', randomClass);
  });




