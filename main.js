var names = ["John", "Jane", "Jim", "Paul", "Alice", "jack", "George"];

for (var i = 0; i < names.length; i++) {
  var name = names[i];
  
  var firstLetter = name.charAt(0).toLowerCase();

  if (firstLetter === 'j') {
    console.log("Goodbye " + name);
  } else {
    console.log("Hello " + name);
  }
}
