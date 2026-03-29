// QUESTION (1)
// It is a mechanism that allows Node.js to handle multiple tasks asynchronously using a single thread by continuously checking and executing queued tasks
// QUESTION (2)
// Libuv is a library that powers Node.js’s asynchronous features. It manages the event loop, thread pool, and handles system operations like file I/O and networking
// QUESTION (3)
// Node.js sends async tasks to the system or Libuv, then continues running other code. When the task is finished, its callback is placed in a queue and executed by the event loop
// QUESTION (4)
// Call Stack: runs synchronous code
// Event Queue: stores completed async tasks
// Event Loop: moves tasks from the queue to the call stack when it’s free
// QUESTION (5)
// It is a group of worker threads used for heavy tasks like file operations
// QUESTION (6)
// Blocking code runs step by step and stops other tasks. Non-blocking code runs in the background and allows other tasks to continue without waiting
