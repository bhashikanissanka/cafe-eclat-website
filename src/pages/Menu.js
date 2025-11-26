import React from 'react';
import '../components/MenuSection.css';

const Menu = () => {
  return (
    <div className="menu-page">
      <div className="container">
        <br/><br/><br/>
        <h1 className="main-title">Today's Featured Specials</h1>
        <br/>

        {/* Featured Specials Section */}
        <div className="featured-section">
          <div className="featured-item">
            <div className="item-image">
              <img src="menu1.jpg" alt="Signature Artisan Burger" />
            </div>
            <div className="item-content">
              <h3 className="item-name">Signature Artisan Burger</h3>
              <p className="item-description">
                Juicy gourmet beef patty with aged cheddar, fresh veggies, and smoky house aioli on a toasted brioche bun.
              </p>
              <span className="item-price">Rs.2500.00</span>
            </div>
          </div>
          
          <div className="featured-item">
            <div className="item-image">
              <img src="menu2.jpg" alt="Premium Classic Submarine" />
            </div>
            <div className="item-content">
              <h3 className="item-name">Premium Classic Submarine</h3>
              <p className="item-description">
               Soft baguette filled with roasted chicken, crisp greens, tomatoes, mozzarella, and a zesty herb mayo.
              </p>
              <span className="item-price">Rs.2800.00</span>
            </div>
          </div>
        </div>
        <br/><br/><br/>

           {/* Starters Section */}
        <div className="food-section">
          <h2 className="section-title">Starters</h2>
          <div className="food-grid">
            <div className="food-item">
              <div className="item-image">
                <img src="starter1.jpg" alt="Traffic Premium Fries" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Truffle Parmesan Fries</h3>
                <p className="item-description">
                  Crispy fries tossed in truffle oil, parmesan, and herbs.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="starter2.jpg" alt="Garlic Butter Frawls" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Garlic Butter Prawns</h3>
                <p className="item-description">
                  Sautéed prawns in garlic butter with a hint of lemon.
                </p>
                <span className="item-price">Rs.1850.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="starter3.jpg" alt="Creany Monkrom Soap" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Creamy Mushroom Soup</h3>
                <p className="item-description">
                  Silky mushroom blend with herbs and toasted bread.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="starter4.jpg" alt="Creant Salad Cup" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Caesar Salad Cup</h3>
                <p className="item-description">
                    Romaine lettuce, parmesan, and creamy caesar dressing.
                </p>
                <span className="item-price">Rs.2000.00</span>
              </div>
            </div>
          </div>
        </div>
        <br/><br/><br/><br/>

         {/* Mains Section */}
        <div className="food-section">
          <h2 className="section-title">Mains</h2>
          <div className="food-grid">
            <div className="food-item">
              <div className="item-image">
                <img src="main1.jpg" alt="Traffic Premium Fries" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Creamy Alfredo Pasta</h3>
                <p className="item-description">
                  Rich, velvety alfredo sauce tossed with fettuccine and parmesan.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="main2.jpg" alt="Garlic Butter Frawls" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Grilled Herb Chicken</h3>
                <p className="item-description">
                  Tender chicken grilled with herbs, served with roasted veggies.
                </p>
                <span className="item-price">Rs.1850.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="main3.jpg" alt="Creany Monkrom Soap" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Signature Gourmet Burger</h3>
                <p className="item-description">
                  Juicy beef patty with cheddar, fresh veggies, and smoky aioli.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="main4.jpg" alt="Creant Salad Cup" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Classic Chicken Submarine</h3>
                <p className="item-description">
                    Roasted chicken, greens, tomatoes, mozzarella, and herb mayo in a soft baguette.
                </p>
                <span className="item-price">Rs.2000.00</span>
              </div>
            </div>
          </div>
        </div>
         <br/><br/><br/><br/>
    
        {/* Deserts Section */}
        <div className="food-section">
          <h2 className="section-title">Deserts</h2>
          <div className="food-grid">
            <div className="food-item">
              <div className="item-image">
                <img src="desert1.jpg" alt="Traffic Premium Fries" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Chocolate Lava Cake</h3>
                <p className="item-description">
                  Warm chocolate cake with a gooey molten center, served with a scoop of vanilla bean ice cream.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="desert2.jpg" alt="Garlic Butter Frawls" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Cheesecake</h3>
                <p className="item-description">
                  Classic rich and creamy cheesecake on a graham cracker crust, topped with berry compote.
                </p>
                <span className="item-price">Rs.1850.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="desert3.jpg" alt="Creany Monkrom Soap" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Seasonal Fruit Platter</h3>
                <p className="item-description">
                  A refreshing assortment of fresh seasonal fruits, perfect for a lighter dessert.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>

          </div>
        </div>
         <br/><br/><br/><br/>
    
    {/* Drinks Section */}
        <div className="food-section">
          <h2 className="section-title">Deserts</h2>
          <div className="food-grid">
            <div className="food-item">
              <div className="item-image">
                <img src="drink1.jpg" alt="Traffic Premium Fries" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Fresh Orange Juice</h3>
                <p className="item-description">
                  Pure, freshly squeezed orange juice, a perfect start to your day or refreshing anytime.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="drink2.jpg" alt="Garlic Butter Frawls" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Premium Coffee</h3>
                <p className="item-description">
                  Our rich blend of premium arabica beans, brewed to perfection. Available hot or iced.
                </p>
                <span className="item-price">Rs.1850.00</span>
              </div>
            </div>
            
            <div className="food-item">
              <div className="item-image">
                <img src="drink3.jpg" alt="Creany Monkrom Soap" />
              </div>
              <div className="item-content">
                <h3 className="item-name">Soft Drinks (Coca-Cola, Sprite...)</h3>
                <p className="item-description">
                  Selection of popular soft drinks to quench your thirst.
                </p>
                <span className="item-price">Rs.1500.00</span>
              </div>
            </div>

          </div>
        </div>
    



      </div>
    </div>
  );
};

export default Menu;