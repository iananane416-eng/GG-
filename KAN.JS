document.addEventListener('DOMContentLoaded', function () {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const navLinks = document.querySelectorAll('.site-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const rangeInput = document.getElementById('investmentAmount');
  const selectedAmount = document.getElementById('selectedAmount');
  const dailyProfit = document.getElementById('dailyProfit');
  const projectedProfit = document.getElementById('projectedProfit');
  const totalReturn = document.getElementById('totalReturn');
  const investmentMessage = document.getElementById('investmentMessage');
  const investButton = document.querySelector('.invest-button');
  const depositButton = document.querySelector('.deposit-button');
  const withdrawButton = document.querySelector('.withdraw-button');
  const depositForm = document.querySelector('.deposit-form');
  const modal = document.getElementById('investmentModal');
  const closeModalButton = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const modalFormWrapper = document.getElementById('modalFormWrapper');
  const investmentForm = document.getElementById('investmentForm');

  function calculateProjection(amount) {
    let daily = 0;

    if (amount <= 500) {
      daily = 3.5 + ((amount - 200) / 300) * 4.5;
    } else if (amount <= 800) {
      daily = 8 + ((amount - 500) / 300) * 8;
    } else if (amount <= 1200) {
      daily = 16 + ((amount - 800) / 400) * 6;
    } else {
      daily = 22 + ((amount - 1200) / 1800) * 33;
    }

    const durationDays = 90;
    const profitForThreeMonths = daily * durationDays;
    const totalAfterThreeMonths = amount + profitForThreeMonths;

    return {
      amount,
      daily: daily.toFixed(2),
      projected: profitForThreeMonths.toFixed(2),
      total: totalAfterThreeMonths.toFixed(2)
    };
  }

  function updateProjection() {
    const amount = Number(rangeInput.value);
    const projection = calculateProjection(amount);

    selectedAmount.textContent = `${projection.amount} GHC`;
    dailyProfit.textContent = `${projection.daily} GHC`;
    projectedProfit.textContent = `${projection.projected} GHC`;
    totalReturn.textContent = `${projection.total} GHC`;
  }

  if (rangeInput) {
    rangeInput.addEventListener('input', updateProjection);
    updateProjection();
  }

  if (investButton) {
    investButton.addEventListener('click', function () {
      const amount = Number(rangeInput.value);
      const projection = calculateProjection(amount);
      investmentMessage.textContent = `Investment request created for ${projection.amount} GHC with ${projection.daily} GHC daily profit.`;
      if (modal && modalMessage && modalTitle && modalFormWrapper) {
        modalTitle.textContent = 'Investment request received';
        modalMessage.textContent = `You selected ${projection.amount} GHC with an estimated ${projection.daily} GHC daily profit. Please submit your details to proceed.`;
        modalFormWrapper.style.display = 'block';
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  }

  if (depositButton) {
    depositButton.addEventListener('click', function () {
      if (modal && modalMessage && modalTitle && modalFormWrapper) {
        modalTitle.textContent = 'Deposit Notice';
        modalMessage.textContent = 'Deposit through MTN Mobile Money to 0548328369. Our website name is CHARLLOTE ANTWI. We are currently facing a wallet problem and fixing the issue, so deposits are being made through our mobile money option digitally. Thank you for choosing Golden Growth Investment.';
        modalFormWrapper.style.display = 'none';
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  }

  if (withdrawButton) {
    withdrawButton.addEventListener('click', function () {
      if (modal && modalMessage && modalTitle && modalFormWrapper) {
        modalTitle.textContent = 'Withdrawal Notice';
        modalMessage.textContent = 'Withdrawal requests are being processed. Please contact support for assistance with your withdrawal request.';
        modalFormWrapper.style.display = 'none';
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  }

  if (closeModalButton && modal) {
    closeModalButton.addEventListener('click', function () {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden', 'true');
    });
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  if (investmentForm) {
    investmentForm.addEventListener('submit', function (event) {
      event.preventDefault();
      modalTitle.textContent = 'Investment request received';
      modalMessage.textContent = 'Your investment request has been received. Our team will contact you shortly.';
      modalFormWrapper.style.display = 'none';
    });
  }

  if (depositForm) {
    depositForm.addEventListener('submit', function (event) {
      event.preventDefault();
      alert('Deposit proof received. Your payment will be verified shortly.');
    });
  }
});

