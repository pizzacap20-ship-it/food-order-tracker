class FoodOrderSystem {
  constructor() {
    this.foodNameInput = document.getElementById('foodName');
    this.quantityInput = document.getElementById('quantity');
    this.messageArea = document.getElementById('message-area');
    this.orderTableBody = document.getElementById('orderTableBody');
  }

  showMessage(message, isError = false) {
    this.messageArea.textContent = message;
    if (isError) {
      this.messageArea.style.color = '#d9534f';
      this.messageArea.style.backgroundColor = '#f2dede';
    } else {
      this.messageArea.style.color = '#5cb85c';
      this.messageArea.style.backgroundColor = '#dff0d8';
    }
  }

  addOrder() {
    const name = this.foodNameInput.value.trim();
    const quantity = parseInt(this.quantityInput.value, 10);

    if (!name || isNaN(quantity) || quantity < 1 || quantity > 10) {
      this.showMessage(
        'Please enter a food name and a quantity between 1 and 10!',
        true
      );
      return;
    }

    const newRow = document.createElement('tr');
    const itemCell = document.createElement('td');
    const quantityCell = document.createElement('td');

    itemCell.textContent = name;
    quantityCell.textContent = quantity;

    newRow.appendChild(itemCell);
    newRow.appendChild(quantityCell);

    this.orderTableBody.appendChild(newRow);

    this.showMessage(`Added ${quantity} orders of ${name} to the list!`);

    this.foodNameInput.value = '';
    this.quantityInput.value = '1';
    this.foodNameInput.focus();
  }
}

const orderSystem = new FoodOrderSystem();
