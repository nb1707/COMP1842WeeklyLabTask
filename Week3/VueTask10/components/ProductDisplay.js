app.component('product-display', {
    props:{
        premium:{
          type: Boolean,
          required: true
        }
    },
    template:
    /*html*/
    `<div class="product-display">
        <div class="product-container">
          <div class="product-image">
            <img :class="{'out-of-stock-img': !inStock }" v-bind:src="image">
          </div>
          <div class="product-info">
            <h1>{{ title }}</h1>
            <p v-if="inStock">In stock</p>
            <p v-else>Out of stock</p>
            <p>Shipping: {{ shipping }}</p>
            <p v-if="onSale">{{ title }} are on sale!</p>
            <product-detail :details="details"></product-detail>

            <div 
              v-for="variant, index in variants" 
              :key="variant.id" 
              @mouseover="updateVariant(index)"
              class="color-circle"
              :style="{ backgroundColor: variant.color }">
            </div>
            <!-- Task -->
            <button class="button" 
              @click="addToCart"
              :disabled="!inStock"
              :class="{ disabledButton: !inStock }">
              Add to cart
            </button>
            <!-- Challenge -->
            <button class="button" 
              @click="removeCart" 
              :disabled="!inStock"
              :class="{ disabledButton: !inStock }">
              Remove items from cart
            </button>
          </div>
        </div>
      </div>`,
      data() {
        return {
            onSale: true,
            brand: 'Vue Mastery',
            product: 'Socks',
            selectedVariant: 0,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
                { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 },
            ],
        }
    },
    methods :{
        // Task
        addToCart(){
            this.$emit('add-to-cart', this.variants[this.selectedVariant].id)
        },
        dateVariant(index){
            this.selectedVariant = index
        },
        // Challenge
        removeCart(){
            this.$emit('remove-items-from-cart', 
              this.variants[this.selectedVariant].id)
        },
        updateVariant(index){
            this.selectedVariant = index
        }
        
    },
    computed: {
        title(){
            return this.brand + ' ' + this.product
        },
        image(){
            return this.variants[this.selectedVariant].image
        },
        inStock(){
            return this.variants[this.selectedVariant].quantity
        },
        shipping(){
          if (this.premium){
            return "Free"
          }
          return 2.99
        }
    }
})