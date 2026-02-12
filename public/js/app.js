//Immediately-Invoked Function Expression (IIFE)
(function () {
  const infoProduct = $("#infoProduct");
  $("a.open-info-product").click(function (event) {
    event.preventDefault();
    const id = $(this).attr('data-id');
    const href = `/api/show/${id}`;
    $.get(href, function (data) {
      $(infoProduct).find("#productName").text(data.name);
      $(infoProduct).find("#productPrice").text(data.price);
      $(infoProduct).find("#productImage").attr("src", "/img/" + data.photo);
      infoProduct.modal('show');
    })

  });
  $(".closeInfoProduct").click(function (e) {
    infoProduct.modal('hide');
  });
})();


//Immediately-Invoked Function Expression (IIFE)
(function () {
  const cartProduct = $("#cart-modal");
  $("a.open-cart-product").click(function (event) {

    event.preventDefault();
    const id = $(this).attr('data-id');
    console.log(id);
    const href = `/cart/add/${id}`;
    $.get(href, function (data) {
      $(cartProduct).find("#productName").text(data.name);
      $(cartProduct).find("#productPrice").text(data.price);
      $(cartProduct).find("#productImage").attr("src", "/img/" + data.photo);
      $(cartProduct).find("#productQuantity").text(data.quantity);

      cartProduct.modal('show');
      const updateButton = cartProduct.find("#data-container .update")
      updateButton.unbind();
      updateButton.click(function (event) {
        event.preventDefault();
        var hrefUpdate = "/cart/update/" + id;
        //Hacer un post a update con la cantidad introducida por el usuario
        hrefUpdate += "/" + $(cartProduct).find("#productQuantity").val();
        $.post(hrefUpdate, {}, function (data) {
          totalItems.text(data.totalItems);
        });
      });
    })

  });
  $(".closeCart").click(function (e) {
    cartProduct.modal('hide');
  });
})();
/* 
//Immediately-Invoked Function Expression (IIFE)
(function(){
    const cartProduct = $("#cart-modal");
    $( "button.update" ).click(function(event) {
      event.preventDefault();
      const id = $( this ).attr('data-id');
      quantity =  $( cartProduct ).find( "#productQuantity" ).text();

      const href = `/cart/update/${id}/${quantity}`;
      $.get( href, function(data) {
        $( cartProduct ).find( "#productName" ).text(data.name);
        $( cartProduct ).find( "#productPrice" ).text(data.price);
        $( cartProduct ).find( "#productImage" ).attr("src", "/img/" + data.photo);
        $( cartProduct ).find( "#productQuantity" ).text(data.quantity);

        cartProduct.modal('show');
      })
      
    });
    $(".closeCart").click(function (e) {
      cartProduct.modal('hide');
    });
})(); */