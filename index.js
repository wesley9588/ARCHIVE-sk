// index.js
// 메인 페이지가 열릴 때 마다 한번만 물건의 정보를
// 가져오면 된다. 

console.log("페이지 한번 실행됨!");
let 메인상품들div태그 = document.
                      getElementById('메인상품들');

axios
  .get("https://dummyjson.com/products")
  .then(function(응답){
      console.log(응답);
      // 1. 응답받은 데이터에서 실제 상품배열 꺼내기
      let 상품배열 = 응답.data.products;
      console.log(상품배열);

      // 2. 메인상품들 태그에 기존 내용이 있을 수있으니
      // 초기화 
      메인상품들div태그.innerHTML = '';

      // 3. api에서 받아온 데이터를 기준으로 4개만
      // HTML 생성해서 사용할 것 ! 
      for(상품 of 상품배열){

        if(상품.id >= 5){
          break; //반복을 종료한다. 반복멈춤
        }

        메인상품들div태그.innerHTML += `
           <div class="상품한개">
                <img src="${상품.thumbnail}" alt="11">
                <p>${상품.title}</p>
                <p>${상품.price}</p>
              </div> 
        `;
      }
  
  });