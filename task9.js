// 1
class Todo {
  constructor(id, title, isDone = false, createdAt = new Date()) {
    this.id = id;
    this.title = title;
    this.isDone = isDone;
    this.createdAt = createdAt;
  }
}

class TodoList {
  constructor() {
    this.todos = [];
  }

  addTodo(id, title) {
    if (this.todos.find((todo) => todo.id === id) === undefined) {
      const newTodo = new Todo(id, title);
      this.todos.push(newTodo);
      return newTodo;
    } else {
      console.log("todo with such ID already exists");
    }
  }

  deleteTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  checkActiveTodo(id) {
    const todo = this.todos.find((todo) => todo.id === id);
    if (todo) {
      todo.isDone = true;
    }
    return todo;
  }

  getTodosByFilter(filter = "all") {
    if (filter === "active") {
      return this.todos.filter((todo) => !todo.isDone);
    } else if (filter === "done") {
      return this.todos.filter((todo) => todo.isDone);
    }
    return this.todos;
  }

  getAllTodos(options = {}) {
    if (options.active === true) {
      return this.todos.filter((todo) => !todo.isDone);
    }

    if (options.active === false) {
      return this.todos.filter((todo) => todo.isDone);
    }

    return this.todos;
  }
}

// const list = new TodoList();
// list.addTodo(456, "do that");
// list.deleteTodo(456);
// list.addTodo(456, "do that");
// const b = list.checkActiveTodo(456);
// list.addTodo(333, 'die')
// console.log(list.getAllTodos({active: true}));
// console.log(list.getTodosByFilter("done"));

// 2
class Item {
  constructor(name, price, quantity = 1) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

class Cart {
  constructor() {
    this.cart = [];
  }

  addToCart(item) {
    const existingItem = this.cart.find((e) => e === item)
    if (existingItem !== undefined) {
      existingItem.quantity += item.quantity;
    } else {
      this.cart.push(item);
    }
  }

  removeFromCart(item) {
    if (this.cart.find((e) => e === item) !== undefined) {
      this.cart = this.cart.filter((e) => e !== item);
    } else {
      console.log("You don't have this item in the cart");
    }
  }

  updateItem(item, newQuantity) {
    const existingItem = this.cart.find((e) => e === item);

    if (existingItem) {
      if (newQuantity <= 0) {
        this.removeFromCart(item);
      } else {
        existingItem.quantity = newQuantity;
      }
    } else {
      console.log("No such item found to update");
    }
  }

  calculateTotalPrice() {
    return this.cart.reduce((price, item) => price + item.quantity * item.price, 0);
  }

  showCart(){
    console.log(this.cart);
  }
}

// const a = new Item("fork", 10);
// const b = new Item("House", 1000000);
// const c = new Item("bag", 50, 5);
// const cart1 = new Cart();
// cart1.addToCart(a);
// cart1.addToCart(a);
// cart1.addToCart(c);
// cart1.removeFromCart(a);
// cart1.removeFromCart(b);
// cart1.updateItem(b, 2)
// cart1.addToCart(a)
// cart1.updateItem(a, 5)
// console.log(cart1.calculateTotalPrice());
// cart1.showCart()


// 3
class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }
}


class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    if (book instanceof Book) {
      this.books.push(book);
    } else {
      console.log("This is not a Book class object");
    }
  }

  removeBook(book) {
    if(this.books.find(b => b === book) !== undefined){
        this.books = this.books.filter(b => b !== book);
    }
    else{
      console.log("The specified book was not found in the library.");
    }

  }

  listBooks(sortBy = null) {
    const booksCopy = [...this.books];

    if (sortBy === 'year') {
      return booksCopy.sort((a, b) => a.year - b.year);
    }

    if (sortBy === 'yearR') {
      return booksCopy.sort((a, b) => b.year - a.year);
    }

    return booksCopy;
  }
}

// const myLibrary = new Library();

// const cloneBook1 = new Book("Hamlet", "Shakespeare", 1603);
// const cloneBook2 = new Book("Hamlet", "Fakespeare", 2005);
// const anotherBook = new Book("1984", "George Orwell", 1949);
// const uselessBook = new Book("Bible", "Random Men", 0)

// myLibrary.addBook(cloneBook1);
// myLibrary.addBook(cloneBook2);
// myLibrary.addBook(anotherBook);
// myLibrary.addBook(uselessBook);

// console.log(myLibrary.listBooks());

// myLibrary.removeBook(uselessBook); 

// console.log(myLibrary.listBooks());

// console.log(myLibrary.listBooks('yearR'));


// 4
class Contact {
  constructor(name, phone, email) {
    this.name = name;
    this.phone = phone;
    this.email = email;
  }
}

class ContactManager {
  constructor() {
    this.contacts = [];
  }


  addNewContact(contact) {
    if (!(contact instanceof Contact)) {
      console.log("This is not a Contact class object");
      return false;
    }

    const isPhoneDuplicate = this.contacts.some(c => c.phone === contact.phone);
    if (isPhoneDuplicate) {
      console.log(`A contact with the phone number "${contact.phone}" already exists.`);
      return false;
    }

    const isEmailDuplicate = this.contacts.some(c => c.email.toLowerCase() === contact.email.toLowerCase());
    if (isEmailDuplicate) {
      console.log(`A contact with the email "${contact.email}" already exists.`);
      return false;
    }

    this.contacts.push(contact);
    console.log(`Contact "${contact.name}" has been added.`);
    return true;
  }

  viewAllContacts() {
    return this.contacts;
  }

  updatePhone(contact, newPhone) {
    const foundContact = this.contacts.find(c => c === contact);
    
    if (!foundContact) {
      console.log("The specified contact was not found");
      return false;
    }

    const isPhoneDuplicate = this.contacts.some(c => c !== contact && c.phone === newPhone);
    if (isPhoneDuplicate) {
      console.log(`Cannot update. The phone number "${newPhone}" is already taken.`);
      return false;
    }

    foundContact.phone = newPhone;
    console.log(`Phone updated for "${foundContact.name}"`);
    return true;
  }

  deleteContact(contact) {
    const initialLength = this.contacts.length;
    this.contacts = this.contacts.filter(c => c !== contact);

    if (this.contacts.length === initialLength) {
      console.log("The specified contact was not found");
      return false;
    }

    console.log("Contact has been deleted");
    return true;
  }
}


// const manager = new ContactManager();

// const contact1 = new Contact("John Doe", "555-111", "john@example.com");
// const contact2 = new Contact("Jane Smith", "555-222", "jane@example.com");

// manager.addNewContact(contact1);
// manager.addNewContact(contact2);

// const duplicatePhone = new Contact("Bob Vance", "555-111", "bob@example.com");
// manager.addNewContact(duplicatePhone); 

// const duplicateEmail = new Contact("Alice Green", "555-333", "john@example.com");
// manager.addNewContact(duplicateEmail); 


// manager.updatePhone(contact1, "555-999"); 
// manager.updatePhone(contact1, "555-222"); 
// manager.deleteContact(contact2);

// console.log(manager.viewAllContacts());