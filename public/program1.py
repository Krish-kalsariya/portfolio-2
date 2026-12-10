# # 1. Write a Python program to perform insertion, deletion, searching and traversal operations on an 
# # array. 
# # Array Operations Using UDF

# Display array elements
def display(arr):
    print("Array:", arr)

# Insert element at given position
def insert(arr):
    value = int(input("Enter element to insert: "))
    pos = int(input("Enter position: "))
    arr.insert(pos - 1, value)
    print("Element inserted successfully")

# Delete element from given position
def delete(arr):
    pos = int(input("Enter position to delete: "))
    arr.pop(pos - 1)
    print("Element deleted successfully")

# Search for an element in the array
def search(arr):
    value = int(input("Enter element to search: "))
    if value in arr:
        print("Element found")
    else:
        print("Element not found")


# Main Program
arr = list(map(int, input("Enter array elements: ").split()))

display(arr)

insert(arr)
display(arr)

delete(arr)
display(arr)

search(arr)


# 2. Write a Python program to implement Linear Search and Binary Search and compare their results.
# Linear Search and Binary Search

# Check each element one by one
def linear_search(arr, key):
    for i in range(len(arr)):
        if arr[i] == key:
            return i
    return -1

# Search in sorted array by dividing in half
def binary_search(arr, key):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == key:
            return mid
        elif arr[mid] < key:
            low = mid + 1
        else:
            high = mid - 1
    return -1

arr = list(map(int, input("Enter elements: ").split()))
arr.sort()
print("Sorted Array:", arr)

key = int(input("Enter element to search: "))

a = linear_search(arr, key)
b = binary_search(arr, key)

if a != -1:
    print("Linear Search: Element found at position", a + 1)
else:
    print("Linear Search: Element not found")

if b != -1:
    print("Binary Search: Element found at position", b + 1)
else:
    print("Binary Search: Element not found")

# 3. Write a Python program to implement Bubble Sort and display the array after each pass. 
# Bubble Sort - Display array after each pass

# Sort array by repeatedly swapping adjacent elements
def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
        print("Pass", i + 1, ":", arr)

arr = list(map(int, input("Enter elements: ").split()))
print("Original Array:", arr)
bubble_sort(arr)
print("Sorted Array:", arr)


# 4. Write a Python program to implement Insertion Sort and arrange the given elements in ascending 
# order. 
# Insertion Sort

# Sort array by inserting each element into its right place
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j = j - 1
        arr[j + 1] = key
    return arr

a = list(map(int, input("Enter integers separated by spaces: ").split()))
insertion_sort(a)
print("Sorted array:", a)

# 5. Write a Python program to create a singly linked list and display all its nodes.
# Create and Display a Singly Linked List

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

# Create a singly linked list from user input
def create_list():
    head = None
    temp = None
    n = int(input("Enter number of nodes:"))

    for i in range(n):
        data = int(input("Enter data:"))
        new_node = Node(data)

        if head is None:
            head = new_node
            temp = new_node
        else:
            temp.next = new_node
            temp = new_node
    return head

# Display all nodes in the linked list
def display(head):
    temp = head
    while temp is not None:
        print(temp.data, end=" -> ")
        temp = temp.next
    print("None")

head = create_list()
print("Singly Linked List:")
display(head)


# 6. Write a Python program to insert a new node at the beginning, end and a specified position in a 
# singly linked list. 

# Singly Linked List - Insert at Beginning, End and Position

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

# Insert node at the beginning
def insert_begin(head, data):
    new_node = Node(data)
    new_node.next = head
    return new_node

# Insert node at the end
def insert_end(head, data):
    new_node = Node(data)
    if head is None:
        return new_node
    temp = head
    while temp.next:
        temp = temp.next
    temp.next = new_node
    return head

# Insert node at a specific position
def insert_position(head, data, pos):
    if pos < 1:
        print("Invalid position")
        return head
    if pos == 1:
        return insert_begin(head, data)

    temp = head
    for i in range(pos - 2):
        if temp is None:
            print("Invalid position")
            return head
        temp = temp.next

    if temp is None:
        print("Invalid position")
        return head

    new_node = Node(data)
    new_node.next = temp.next
    temp.next = new_node
    return head

def display(head):
    while head:
        print(head.data, end=" -> ")
        head = head.next
    print("None")

head = None
n = int(input("Enter number of nodes: "))
for i in range(n):
    data = int(input("Enter data: "))
    head = insert_end(head, data)

print("Original List:")
display(head)

data = int(input("Enter data at beginning: "))
head = insert_begin(head, data)

data = int(input("Enter data at end: "))
head = insert_end(head, data)

data = int(input("Enter data to insert: "))
pos = int(input("Enter position: "))
head = insert_position(head, data, pos)

print("Updated List:")
display(head)

# 7. Write a Python program to delete a node from the beginning, end and a specified position in a 
# singly linked list. 
# Singly Linked List - Delete from Beginning, End and Position

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

def insert(head, data):
    new_node = Node(data)
    if head is None:
        return new_node
    temp = head
    while temp.next:
        temp = temp.next
    temp.next = new_node
    return head

# Delete the first node
def delete_begin(head):
    if head is not None:
        head = head.next
    return head

# Delete the last node
def delete_end(head):
    if head is None or head.next is None:
        return None
    temp = head
    while temp.next.next:
        temp = temp.next
    temp.next = None
    return head

# Delete node at a specific position
def delete_position(head, pos):
    if head is None or pos < 1:
        print("Invalid position or empty list")
        return head
    if pos == 1:
        return head.next

    temp = head
    for i in range(pos - 2):
        if temp.next is None:
            print("Invalid position")
            return head
        temp = temp.next

    if temp.next is None:
        print("Invalid position")
        return head
    temp.next = temp.next.next
    return head

def display(head):
    while head:
        print(head.data, end=" -> ")
        head = head.next
    print("None")

head = None
n = int(input("Enter number of nodes: "))
for i in range(n):
    data = int(input("Enter data: "))
    head = insert(head, data)

print("Original List:")
display(head)

head = delete_begin(head)
print("After deleting beginning:")
display(head)

head = delete_end(head)
print("After deleting end:")
display(head)

pos = int(input("Enter position to delete: "))
head = delete_position(head, pos)
print("After deleting position:")
display(head)


# 8. Write a Python program to reverse a singly linked list.
# Reverse a Singly Linked List

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

def create_list():
    head = None
    temp = None
    n = int(input("Enter number of nodes: "))

    for i in range(n):
        data = int(input("Enter data: "))
        new_node = Node(data)

        if head is None:
            head = new_node
            temp = new_node
        else:
            temp.next = new_node
            temp = new_node
    return head

# Reverse the linked list pointers
def reverse(head):
    prev = None
    current = head
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    return prev

# Display all nodes in the linked list
def display(head):
    temp = head
    while temp is not None:
        print(temp.data, end=" -> ")
        temp = temp.next
    print("None")

head = create_list()

print("Original List:")
display(head)

head = reverse(head)
print("Reversed List:")
display(head)


# 9. Write a Python program to create and traverse a doubly linked list. 
# Create and Traverse a Doubly Linked List

class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

def create_list():
    head = None
    temp = None
    n = int(input("Enter number of nodes: "))

    for i in range(n):
        data = int(input("Enter data: "))
        new_node = Node(data)

        if head is None:
            head = new_node
            temp = new_node
        else:
            temp.next = new_node
            new_node.prev = temp
            temp = new_node
    return head

# Traverse and print list from start to end
def forward(head):
    temp = head
    while temp:
        print(temp.data, end=" <-> ")
        temp = temp.next
    print("None")

# Traverse and print list from end to start
def backward(head):
    temp = head
    if temp is None:
        print("None")
        return
    while temp.next:
        temp = temp.next
    while temp:
        print(temp.data, end=" <-> ")
        temp = temp.prev
    print("None")

head = create_list()
print("Forward Traversal:")
forward(head)
print("Backward Traversal:")
backward(head)


# 10. Write a Python program to perform insertion and deletion operations in a circular linked list. 
# Circular Linked List - Insertion and Deletion

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

# Insert node at the end of circular list
def insert(head, data):
    new_node = Node(data)
    if head is None:
        new_node.next = new_node
        return new_node

    temp = head
    while temp.next != head:
        temp = temp.next
    temp.next = new_node
    new_node.next = head
    return head

# Delete the first node from circular list
def delete(head):
    if head is None:
        print("List is empty")
        return None
    if head.next == head:
        return None

    temp = head
    while temp.next != head:
        temp = temp.next
    head = head.next
    temp.next = head
    return head

def display(head):
    if head is None:
        print("List is empty")
        return
    temp = head
    while True:
        print(temp.data, end=" -> ")
        temp = temp.next
        if temp == head:
            break
    print("(Back to Head)")

head = None
n = int(input("Enter number of nodes: "))
for i in range(n):
    data = int(input("Enter data: "))
    head = insert(head, data)

print("Original List:")
display(head)

data = int(input("Enter new element: "))
head = insert(head, data)
print("After Insertion:")
display(head)

head = delete(head)
print("After Deletion:")
display(head)


# 11. Write a Python program to implement a stack using a list with push, pop, peek and display operations.

# Stack Using List - Push, Pop, Peek and Display

# Push element onto the stack
def push(stack, value):
    stack.append(value)
    print("Element pushed:", value)

# Pop top element from the stack
def pop_element(stack):
    if len(stack) == 0:
        print("Stack is empty")
    else:
        print("Deleted element:", stack.pop())

# View top element without removing it
def peek(stack):
    if len(stack) == 0:
        print("Stack is empty")
    else:
        print("Top element:", stack[-1])

def display(stack):
    print("Stack:", stack)

stack = []

while True:
    print("\n1.Push  2.Pop  3.Peek  4.Display  5.Exit")
    ch = int(input("Enter choice: "))

    if ch == 1:
        value = int(input("Enter value: "))
        push(stack, value)
    elif ch == 2:
        pop_element(stack)
    elif ch == 3:
        peek(stack)
    elif ch == 4:
        display(stack)
    elif ch == 5:
        break
    else:
        print("Invalid choice")


# 12. Write a Python program to check whether an expression contains balanced parentheses using a stack.

# Check Balanced Parentheses Using Stack

# Check if brackets in expression are balanced
def check_balance(expression):
    stack = []

    for ch in expression:
        if ch in "({[":
            stack.append(ch)
        elif ch in ")}]":
            if len(stack) == 0:
                return False

            top = stack.pop()
            if ((ch == ')' and top != '(') or
                (ch == '}' and top != '{') or
                (ch == ']' and top != '[')):
                return False

    return len(stack) == 0

expression = input("Enter expression: ")

if check_balance(expression):
    print("Parentheses are Balanced")
else:
    print("Parentheses are Not Balanced")


# 13. Write a Python program to implement a circular queue with enqueue, dequeue and display operations.

# Circular Queue - Enqueue, Dequeue and Display
# This simple implementation uses a list with a maximum size.

# Add element to the rear of queue
def enqueue(queue, value, size):
    if len(queue) == size:
        print("Queue is Full")
    else:
        queue.append(value)
        print("Inserted:", value)

# Remove element from the front of queue
def dequeue(queue):
    if len(queue) == 0:
        print("Queue is Empty")
    else:
        print("Deleted:", queue.pop(0))

def display(queue):
    print("Queue:", queue)

queue = []
size = int(input("Enter queue size: "))

while True:
    print("\n1.Enqueue  2.Dequeue  3.Display  4.Exit")
    ch = int(input("Enter choice: "))

    if ch == 1:
        value = int(input("Enter value: "))
        enqueue(queue, value, size)
    elif ch == 2:
        dequeue(queue)
    elif ch == 3:
        display(queue)
    elif ch == 4:
        break
    else:
        print("Invalid choice")


# 14. Write a Python program to implement a priority queue and perform insertion and deletion operations.

# Priority Queue - Insertion and Deletion
# Smaller priority number means higher priority.

# Insert element and sort by priority
def insert(queue, value, priority):
    queue.append((priority, value))
    queue.sort()
    print("Element inserted:", value)

# Remove highest priority element (front)
def delete(queue):
    if len(queue) == 0:
        print("Queue is Empty")
    else:
        item = queue.pop(0)
        print("Deleted element:", item[1])

def display(queue):
    print("Priority Queue:", queue)

queue = []

while True:
    print("\n1.Insert  2.Delete  3.Display  4.Exit")
    ch = int(input("Enter choice: "))

    if ch == 1:
        value = int(input("Enter value: "))
        priority = int(input("Enter priority: "))
        insert(queue, value, priority)
    elif ch == 2:
        delete(queue)
    elif ch == 3:
        display(queue)
    elif ch == 4:
        break
    else:
        print("Invalid choice")


# 15. Write a Python program to create a binary tree and display its preorder, inorder and postorder traversals.

# Binary Tree - Preorder, Inorder and Postorder Traversal

class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

# Preorder: Root -> Left -> Right
def preorder(root):
    if root:
        print(root.data, end=" ")
        preorder(root.left)
        preorder(root.right)

# Inorder: Left -> Root -> Right
def inorder(root):
    if root:
        inorder(root.left)
        print(root.data, end=" ")
        inorder(root.right)

# Postorder: Left -> Right -> Root
def postorder(root):
    if root:
        postorder(root.left)
        postorder(root.right)
        print(root.data, end=" ")

root = Node(int(input("Enter root value: ")))
root.left = Node(int(input("Enter left child: ")))
root.right = Node(int(input("Enter right child: ")))
root.left.left = Node(int(input("Enter left child of left node: ")))
root.left.right = Node(int(input("Enter right child of left node: ")))

print("\nPreorder Traversal:")
preorder(root)
print("\nInorder Traversal:")
inorder(root)
print("\nPostorder Traversal:")
postorder(root)


# 16. Write a Python program to perform level-order traversal of a binary tree.

# Level Order Traversal of Binary Tree

class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

# Traverse tree level by level using a queue
def level_order(root):
    if root is None:
        return

    queue = [root]
    while queue:
        node = queue.pop(0)
        print(node.data, end=" ")

        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)

root = Node(int(input("Enter root value: ")))
root.left = Node(int(input("Enter left child: ")))
root.right = Node(int(input("Enter right child: ")))
root.left.left = Node(int(input("Enter left node value: ")))
root.left.right = Node(int(input("Enter right node value: ")))

print("Level Order Traversal:")
level_order(root)


# 17. Write a Python program to construct a binary tree using inorder and preorder traversal sequences.

# Construct Binary Tree Using Preorder and Inorder

class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

# Build binary tree recursively from preorder and inorder
def build_tree(preorder, inorder):
    if not preorder or not inorder:
        return None

    root = Node(preorder[0])
    index = inorder.index(preorder[0])

    root.left = build_tree(preorder[1:index + 1], inorder[:index])
    root.right = build_tree(preorder[index + 1:], inorder[index + 1:])
    return root

def display(root):
    if root:
        display(root.left)
        print(root.data, end=" ")
        display(root.right)

pre = input("Enter preorder elements: ").split()
ino = input("Enter inorder elements: ").split()

if len(pre) != len(ino) or set(pre) != set(ino):
    print("Invalid traversal sequences")
else:
    root = build_tree(pre, ino)
    print("Constructed Tree Inorder:")
    display(root)


# 18. Write a Python program to insert nodes into an AVL tree and perform the required rotations.

# AVL Tree - Insertion and Rotations

class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None
        self.height = 1

# Get height of a node
def height(node):
    if node is None:
        return 0
    return node.height

# Perform right rotation to balance tree
def right_rotate(y):
    x = y.left
    temp = x.right
    x.right = y
    y.left = temp

    y.height = 1 + max(height(y.left), height(y.right))
    x.height = 1 + max(height(x.left), height(x.right))
    return x

# Perform left rotation to balance tree
def left_rotate(x):
    y = x.right
    temp = y.left
    y.left = x
    x.right = temp

    x.height = 1 + max(height(x.left), height(x.right))
    y.height = 1 + max(height(y.left), height(y.right))
    return y

# Insert node into AVL tree and balance it
def insert(root, data):
    if root is None:
        return Node(data)

    if data < root.data:
        root.left = insert(root.left, data)
    elif data > root.data:
        root.right = insert(root.right, data)
    else:
        return root

    root.height = 1 + max(height(root.left), height(root.right))
    balance = height(root.left) - height(root.right)

    # LL case
    if balance > 1 and data < root.left.data:
        return right_rotate(root)

    # RR case
    if balance < -1 and data > root.right.data:
        return left_rotate(root)

    # LR case
    if balance > 1 and data > root.left.data:
        root.left = left_rotate(root.left)
        return right_rotate(root)

    # RL case
    if balance < -1 and data < root.right.data:
        root.right = right_rotate(root.right)
        return left_rotate(root)

    return root

def display(root):
    if root:
        display(root.left)
        print(root.data, end=" ")
        display(root.right)

root = None
n = int(input("Enter number of nodes: "))

for i in range(n):
    data = int(input("Enter value: "))
    root = insert(root, data)

print("AVL Tree Inorder:")
display(root)


# 19. Write a Python program to represent a graph using an adjacency matrix and perform Depth First Search (DFS).

# Graph Using Adjacency Matrix and DFS

# Perform Depth First Search recursively
def dfs(graph, vertex, visited):
    visited[vertex] = True
    print(vertex, end=" ")

    for i in range(len(graph)):
        if graph[vertex][i] == 1 and not visited[i]:
            dfs(graph, i, visited)

n = int(input("Enter number of vertices: "))
graph = []

print("Enter adjacency matrix:")
for i in range(n):
    row = list(map(int, input().split()))
    graph.append(row)

start = int(input("Enter starting vertex: "))
visited = [False] * n

print("DFS Traversal:")
dfs(graph, start, visited)


# 20. Write a Python program to represent a graph using an adjacency list and perform Breadth First Search (BFS).

# Graph Using Adjacency List and BFS

# Perform Breadth First Search using a queue
def bfs(graph, start):
    visited = [False] * len(graph)
    queue = [start]
    visited[start] = True

    while queue:
        vertex = queue.pop(0)
        print(vertex, end=" ")

        for neighbour in graph[vertex]:
            if not visited[neighbour]:
                visited[neighbour] = True
                queue.append(neighbour)

n = int(input("Enter number of vertices: "))
graph = {}

for i in range(n):
    values = list(map(int, input(
        f"Enter connected vertices of {i}: ").split()))
    graph[i] = values

start = int(input("Enter starting vertex: "))

print("BFS Traversal:")
bfs(graph, start)
