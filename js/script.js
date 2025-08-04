var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Chart variables
let portfolioChart, dividendChart, yieldChart;

// Calculate button functionality
document.getElementById('calculateBtn').addEventListener('click', function () {
    calculateDividends();
});

// Reset button functionality
document.getElementById('resetBtn').addEventListener('click', function () {
    resetForm();
});

// Calculate button functionality
document.getElementById('calculateBtn').addEventListener('click', function () {
    calculateDividends();
});

// Reset button functionality
document.getElementById('resetBtn').addEventListener('click', function () {
    resetForm();
});

function calculateDividends() {
    // Get form values
    const startingPrincipal = parseFloat(document.getElementById('startingPrincipal').value) || 100000;
    const dividendYield = parseFloat(document.getElementById('dividendYield').value) || 5;
    const annualContribution = parseFloat(document.getElementById('annualContribution').value) || 20000;
    const dividendIncrease = parseFloat(document.getElementById('dividendIncrease').value) || 3;
    const priceAppreciation = parseFloat(document.getElementById('priceAppreciation').value) || 3;
    const taxRate = parseFloat(document.getElementById('taxRate').value) || 15;
    const yearsInvested = parseInt(document.getElementById('yearsInvested').value) || 20;
    const isDrip = document.getElementById('drip').value === 'yes';

    // Dummy calculation (simplified for UI demo)
    const endingBalance = startingPrincipal * Math.pow(1 + (dividendYield + priceAppreciation) / 100, yearsInvested) +
        (annualContribution * yearsInvested * 1.5);
    const totalReturn = ((endingBalance - startingPrincipal - (annualContribution * yearsInvested)) /
        (startingPrincipal + (annualContribution * yearsInvested))) * 100;
    const avgAnnualReturn = Math.pow(endingBalance / startingPrincipal, 1 / yearsInvested) - 1;
    const finalDividendYield = dividendYield * Math.pow(1 + dividendIncrease / 100, yearsInvested);
    const annualDividendIncome = endingBalance * (finalDividendYield / 100);
    const totalDividendPayments = annualDividendIncome * yearsInvested * 0.6; // Simplified
    const yieldOnCost = (annualDividendIncome / startingPrincipal) * 100;

    // Update results
    document.getElementById('endingBalance').textContent = '$' + endingBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('totalReturn').textContent = totalReturn.toFixed(2) + '%';
    document.getElementById('avgAnnualReturn').textContent = (avgAnnualReturn * 100).toFixed(2) + '%';
    document.getElementById('annualDividendIncome').textContent = '$' + annualDividendIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('totalDividendPayments').textContent = '$' + totalDividendPayments.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('yieldOnCost').textContent = yieldOnCost.toFixed(2) + '%';
    document.getElementById('resultYears').textContent = yearsInvested;
    document.getElementById('totalYears').textContent = yearsInvested;

    // Show results section
    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });

    // Generate charts
    generateCharts(startingPrincipal, annualContribution, dividendYield, dividendIncrease, priceAppreciation, yearsInvested);
}

function generateCharts(principal, contribution, yield, dividendGrowth, priceGrowth, years) {
    const labels = [];
    const portfolioData = [];
    const dividendData = [];
    const yieldOnCostData = [];

    for (let i = 0; i <= years; i++) {
        labels.push(i);

        // Simplified portfolio growth calculation
        const yearlyBalance = principal * Math.pow(1 + (priceGrowth / 100), i) + (contribution * i);
        portfolioData.push(yearlyBalance);

        // Simplified dividend growth calculation
        const yearlyDividend = (principal + contribution * i) * (yield / 100) * Math.pow(1 + (dividendGrowth / 100), i);
        dividendData.push(yearlyDividend);

        const totalInvested = principal + (contribution * i);
        const yieldOnCost = (yearlyDividend / totalInvested) * 100;
        yieldOnCostData.push(yieldOnCost);
    }

    // Destroy existing charts
    if (portfolioChart) portfolioChart.destroy();
    if (dividendChart) dividendChart.destroy();
    if (yieldChart) yieldChart.destroy();

    // Portfolio Balance Chart
    const portfolioCtx = document.getElementById('portfolioChart').getContext('2d');
    portfolioChart = new Chart(portfolioCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Portfolio Balance',
                data: portfolioData,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Total Dollars ($)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    },
                    ticks: {
                        callback: function (value) {
                            return '' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    // Dividend Income Chart
    const dividendCtx = document.getElementById('dividendChart').getContext('2d');
    dividendChart = new Chart(dividendCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Dividend Income',
                data: dividendData,
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Annual Dollars ($)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    },
                    ticks: {
                        callback: function (value) {
                            return '' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    const yieldCtx = document.getElementById('yieldChart').getContext('2d');
    window.yieldChart = new Chart(yieldCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Yield On Cost',
                data: yieldOnCostData,
                borderColor: '#4169E1',
                backgroundColor: 'rgba(65, 105, 225, 0.1)',
                borderWidth: 2,
                fill: false,
                tension: 0,
                pointRadius: 0,
                pointHoverRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)',
                        drawBorder: true
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Yield On Cost (%)',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)',
                        drawBorder: true
                    },
                    ticks: {
                        font: {
                            size: 11
                        },
                        callback: function (value) {
                            return value.toFixed(1) + '%';
                        }
                    }
                }
            }
        }
    });
}

function resetForm() {
    // Reset all form fields to default values
    document.getElementById('stockSearch').value = '';
    document.getElementById('investmentType').value = 'portfolio';
    document.getElementById('startingPrincipal').value = '100000';
    document.getElementById('dividendYield').value = '5';
    document.getElementById('distributionFreq').value = 'annually';
    document.getElementById('annualContribution').value = '20000';
    document.getElementById('dividendIncrease').value = '3';
    document.getElementById('drip').value = 'yes';
    document.getElementById('taxRate').value = '15';
    document.getElementById('priceAppreciation').value = '3';
    document.getElementById('taxExempt').value = '0';
    document.getElementById('yearsInvested').value = '20';

    // Hide results section
    document.getElementById('resultsSection').style.display = 'none';

    // Destroy charts if they exist
    if (portfolioChart) {
        portfolioChart.destroy();
        portfolioChart = null;
    }
    if (dividendChart) {
        dividendChart.destroy();
        dividendChart = null;
    }
    if (window.yieldChart) {
        window.yieldChart.destroy();
        window.yieldChart = null;
    }
}

// Add smooth scrolling animation
document.addEventListener('DOMContentLoaded', function () {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards for animation
    document.querySelectorAll('.calculator-card, .results-section, .educational-section').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add input validation and formatting
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function () {
        if (this.value < 0) this.value = 0;
    });
});

// Format currency inputs
document.querySelectorAll('#startingPrincipal, #annualContribution, #taxExempt').forEach(input => {
    input.addEventListener('blur', function () {
        if (this.value) {
            this.value = parseFloat(this.value).toLocaleString('en-US');
        }
    });

    input.addEventListener('focus', function () {
        this.value = this.value.replace(/,/g, '');
    });
});

// Stock search functionality (placeholder)
document.getElementById('stockSearch').addEventListener('input', function () {
    // This would typically connect to a stock API
    // For demo purposes, we'll just show some sample behavior
    if (this.value.length > 2) {
        // In a real application, this would populate dividend data from the selected stock
        console.log('Searching for stocks matching:', this.value);
    }
});