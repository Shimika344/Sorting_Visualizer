let array = [];
let comparisons = 0;
let swaps = 0;
let delayTime = 50;
let isPaused = false;
let bars = [];

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btn-new-array').addEventListener('click', generateArray);
    document.getElementById('btn-bubble-sort').addEventListener('click', () => startSort(bubbleSort, 'Bubble Sort', 'O(n^2)', 'O(n^2)'));
    document.getElementById('btn-selection-sort').addEventListener('click', () => startSort(selectionSort, 'Selection Sort', 'O(n^2)', 'O(n^2)'));
    document.getElementById('btn-quick-sort').addEventListener('click', () => startSort(quickSort, 'Quick Sort', 'O(n^2)', 'O(n log n)'));
    document.getElementById('btn-insertion-sort').addEventListener('click', () => startSort(insertionSort, 'Insertion Sort', 'O(n^2)', 'O(n^2)'));
    document.getElementById('btn-pause').addEventListener('click', pauseSort);
    document.getElementById('btn-resume').addEventListener('click', resumeSort);
    document.getElementById('speedControl').addEventListener('input', function() {
        delayTime = 100 - this.value;
    });

    generateArray();
});

function generateArray() {
    const arrayContainer = document.getElementById('arrayContainer');
    arrayContainer.innerHTML = '';

    array = [];
    bars = [];

    for (let i = 0; i < 25; i++) {
        array.push(Math.floor(Math.random() * 300) + 5);
        const bar = document.createElement('div');
        bar.style.height = `${array[i]}px`;
        bar.classList.add('bar');
        arrayContainer.appendChild(bar);
        bars.push(bar); // Store reference to each bar
    }

    document.getElementById('bigODisplay').textContent = '';
    document.getElementById('performanceDisplay').textContent = '';
}

function swap(arr, idx1, idx2) {
    const temp = arr[idx1];
    arr[idx1] = arr[idx2];
    arr[idx2] = temp;
}

function delay() {
    return new Promise(resolve => setTimeout(resolve, delayTime));
}

function updateBars() {
    for (let i = 0; i < array.length; i++) {
        bars[i].style.height = `${array[i]}px`;
    }
}

function displayBigOComplexity(algorithm, worstCase, averageCase) {
    const bigODisplay = document.getElementById('bigODisplay');
    bigODisplay.innerHTML = `
        <p>${algorithm} - Worst Case: ${worstCase}</p>
        <p>${algorithm} - Average Case: ${averageCase}</p>
    `;
}

function displayPerformanceMetrics(comparisons, swaps, timeTaken) {
    const performanceDisplay = document.getElementById('performanceDisplay');
    performanceDisplay.innerHTML = `
        <p>Comparisons: ${comparisons}</p>
        <p>Swaps: ${swaps}</p>
        <p>Time Taken: ${timeTaken.toFixed(2)} ms</p>
    `;
}

function pauseSort() {
    isPaused = true;
}

function resumeSort() {
    isPaused = false;
}

async function startSort(sortFunction, algorithm, worstCase, averageCase) {
    displayBigOComplexity(algorithm, worstCase, averageCase);
    await sortFunction();
}

// Bubble Sort
async function bubbleSort() {
    comparisons = 0;
    swaps = 0;
    const startTime = performance.now();

    for (let i = 0; i < array.length; i++) {
        let swapped = false;
        for (let j = 0; j < array.length - i - 1; j++) {
            comparisons++;
            if (array[j] > array[j + 1]) {
                swap(array, j, j + 1);
                swaps++;
                swapped = true;
                await delay();
                while (isPaused) await delay();
                updateBars();
            }
        }
        if (!swapped) break;
    }

    const endTime = performance.now();
    displayPerformanceMetrics(comparisons, swaps, endTime - startTime);
}

// Selection Sort
async function selectionSort() {
    comparisons = 0;
    swaps = 0;
    const startTime = performance.now();

    for (let i = 0; i < array.length; i++) {
        let min = i;
        for (let j = i + 1; j < array.length; j++) {
            comparisons++;
            if (array[j] < array[min]) {
                min = j;
            }
        }
        if (i !== min) {
            swap(array, i, min);
            swaps++;
            await delay();
            while (isPaused) await delay();
            updateBars();
        }
    }

    const endTime = performance.now();
    displayPerformanceMetrics(comparisons, swaps, endTime - startTime);
}

// Quick Sort
async function quickSort() {
    let metrics = { comparisons: 0, swaps: 0 };
    const startTime = performance.now();
  
    await quickSortHelper(0, array.length - 1, metrics);
  
    const endTime = performance.now();
    displayPerformanceMetrics(metrics.comparisons, metrics.swaps, endTime - startTime);
}

async function quickSortHelper(startIdx, endIdx, metrics) {
    if (startIdx < endIdx) {
        const pivotIdx = await partition(startIdx, endIdx, metrics);
        await quickSortHelper(startIdx, pivotIdx - 1, metrics);
        await quickSortHelper(pivotIdx + 1, endIdx, metrics);
    }
}

async function partition(startIdx, endIdx, metrics) {
    const pivot = array[endIdx];
    let i = startIdx - 1;

    for (let j = startIdx; j < endIdx; j++) {
        metrics.comparisons++;
        if (array[j] < pivot) {
            i++;
            swap(array, i, j);
            metrics.swaps++;
            await delay();
            while (isPaused) await delay();
            updateBars();
        }
    }

    swap(array, i + 1, endIdx);
    metrics.swaps++;
    await delay();
    while (isPaused) await delay();
    updateBars();

    return i + 1;
}

// Insertion Sort
async function insertionSort() {
    comparisons = 0;
    swaps = 0;
    const startTime = performance.now();

    for (let i = 1; i < array.length; i++) {
        let currentValue = array[i];
        let j = i - 1;
        while (j >= 0 && array[j] > currentValue) {
            comparisons++;
            array[j + 1] = array[j];
            swaps++;
            await delay();
            while (isPaused) await delay();
            updateBars();
            j--;
        }
        array[j + 1] = currentValue;
        updateBars();
    }

    const endTime = performance.now();
    displayPerformanceMetrics(comparisons, swaps, endTime - startTime);
}

// Initialize array on page load
generateArray();
