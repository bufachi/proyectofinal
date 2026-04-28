const args = process.argv.slice(2);

fetch("https://fakestoreapi.com/products")
  .then(res => {
    if (!res.ok) { 
      throw new Error("Error en status: " + res.status);
    }
    return res.json();
  })
  .then(data => {
    const salida = data.map(({ id, title, price, category }) => ({
      id,
      title,
      price,
      category,
    }));

    switch (args[0]) {
      case 'GET':
        const [recursoGet, id] = args[1].split('/');

        if (recursoGet === 'products') {
          if (id) {
            const producto = salida.find(p => p.id === Number(id));
            if (producto) {
              
              console.table([producto]);
            } else {
              console.log("Producto no encontrado.");
            }
          } else {
            console.log("Listado completo de productos");
            console.table(salida);
          }
        } else {
          console.log("Comando inválido. Usa: GET products o GET products/<id>");
        }
        break; 

      case 'POST':
        if (args[1] === 'products' && args[2] && args[3] && args[4]) {
          const newProduct = {
            title: args[2],
            price: parseFloat(args[3]),
            category: args[4],
          };

          fetch("https://fakestoreapi.com/products", {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(newProduct),
          })
          .then(res => {
            if (!res.ok) {
              throw new Error("Error en status: " + res.status);
            }
            return res.json();
          })
          .then(result => {
            console.log("Producto agregado:");
            console.table([{
              ID: result.id,
              Title: result.title,
              Price: result.price,
              Category: result.category,
            }]);
          })
          .catch(err => console.log("Error al agregar el producto:", err));
        } else {
          console.log("Faltan datos para agregar el producto. Usa: POST products <title> <price> <category>");
        }
        break; // Cierra el case 'POST'

      case 'DELETE':
        const [recursoDelete, idDelete] = args[1].split('/');

        if (recursoDelete === 'products') {
          if (idDelete) {
            fetch(`https://fakestoreapi.com/products/${idDelete}`, {
              method: 'DELETE',
            })
            .then(res => {
              if (!res.ok) {
                throw new Error("Error en status: " + res.status);
              }
              return res.json();
            })
            .then(result => {
              console.log("Producto eliminado:");
              console.table({
                ID: result.id,
                Title: result.title,
                Price: result.price,
                Category: result.category,
              });
            })
            .catch(err => console.log("Error al eliminar el producto:", err));
          } else {
            console.log("No hay id para eliminar.");
          }
        } else {
          console.log("Comando inválido");
        }
        break; 

      default:
        console.log("Comando no reconocido. Usa: GET products, GET products/<id>, POST products <title> <price> <category>, o DELETE products/<productId>");
    } 
  }) 
  .catch(err => console.log("Error:", err)); 
