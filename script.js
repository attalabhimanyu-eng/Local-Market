body {
  font-family: Arial, sans-serif;
  padding: 20px;
  background: #f4f4f4;
  transition: background 0.3s, color 0.3s;
}

body.dark {
  background: #222;
  color: #eee;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

form, #searchInput, #loginSection {
  margin: 20px 0;
}

input, select, button {
  padding: 8px;
  margin-right: 10px;
}

#marketplace {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.item {
  background: white;
  padding: 10px;
  border: 1px solid #ccc;
  width: 220px;
  position: relative;
}

body.dark .item {
  background: #333;
  border-color: #555;
}

.item img {
  max-width: 100%;
  height: auto;
  margin-bottom: 10px;
}

.delete-btn, .chat-btn, .pay-btn {
  margin-top: 5px;
  padding: 6px;
  width: 100%;
  cursor: pointer;
}

.delete-btn {
  background: red;
  color: white;
  border: none;
}

.chat-btn {
  background: #007bff;
  color: white;
  border: none;
}

.pay-btn {
  background: green;
  color: white;
  border: none;
}