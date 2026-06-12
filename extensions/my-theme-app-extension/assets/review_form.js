document.addEventListener("DOMContentLoaded", () => {
    const reviewForm = document.getElementById("review-form");
    const starInputs = document.querySelectorAll(".star-input");
    const ratingInput = document.getElementById("selected-rating");
    const ratingError = document.getElementById("rating-error");
    const submitBtn = document.getElementById("submit-review-button");
    const successMessage = document.getElementById("review-success-message");
    const errorMessage = document.getElementById("review-error-message");
    const errorText = document.getElementById("error-text");
  
    let selectedRating = 0;
  
    // ---- Star hover & click ----
    starInputs.forEach((star, index) => {
      star.addEventListener("mouseover", () => {
        starInputs.forEach((s, i) => {
          s.style.color = i <= index ? "#FFD700" : "#ddd";
        });
      });
  
      star.addEventListener("mouseleave", () => {
        starInputs.forEach((s, i) => {
          s.style.color = i < selectedRating ? "#FFD700" : "#ddd";
        });
      });
  
      star.addEventListener("click", () => {
        selectedRating = index + 1;
        ratingInput.value = selectedRating;
        ratingError.style.display = "none";
  
        starInputs.forEach((s, i) => {
          s.style.color = i < selectedRating ? "#FFD700" : "#ddd";
          s.classList.toggle("filled", i < selectedRating);
          s.classList.toggle("empty", i >= selectedRating);
        });
      });
    });
  
    const starContainer = document.getElementById("star-rating-input");
    starContainer.addEventListener("mouseleave", () => {
      starInputs.forEach((s, i) => {
        s.style.color = i < selectedRating ? "#FFD700" : "#ddd";
      });
    });
  
    // ---- Reset form ----
    const resetForm = () => {
      reviewForm.reset();
      selectedRating = 0;
      ratingInput.value = 0;
      starInputs.forEach((s) => {
        s.style.color = "#ddd";
        s.classList.remove("filled");
        s.classList.add("empty");
      });
    };
  
    // ---- Show loading state ----
    const setLoading = (isLoading) => {
      submitBtn.disabled = isLoading;
      submitBtn.textContent = isLoading ? "Submitting..." : "Submit";
    };
  
    // ---- Show success ----
    const showSuccess = () => {
      successMessage.style.display = "block";
      errorMessage.style.display = "none";
  
      // hide success after 4 seconds
      setTimeout(() => {
        successMessage.style.display = "none";
      }, 4000);
    };
  
    // ---- Show error ----
    const showError = (message) => {
      errorText.textContent = message;
      errorMessage.style.display = "block";
      successMessage.style.display = "none";
  
      setTimeout(() => {
        errorMessage.style.display = "none";
      }, 4000);
    };
  
    // ---- Submit handler ----
    if (reviewForm) {
      reviewForm.addEventListener("submit", async (e) => {
        e.preventDefault();
  
        if (selectedRating === 0) {
          ratingError.style.display = "block";
          return;
        }
  
        const reviewerName = document.getElementById("reviewer-name");
        const reviewerText = document.getElementById("reviewer-text");
        const productId = window.__productId;
  
        const review = {
          ownerId: productId,
          name: reviewerName.value.trim(),
          text: reviewerText.value.trim(),
          rating: selectedRating,
          date: new Date().toISOString().split("T")[0],
        };
  
        try {
          setLoading(true);
  
          const res = await fetch("/apps/post-review", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(review),
          });
  
          const response = await res.json();
  
          if (res.ok && response.success) {
            resetForm();
            showSuccess();
          } else {
            showError(response.message || "Something went wrong. Please try again.");
          }
        } catch (error) {
          console.log(error);
          showError("Network error. Please try again.");
        } finally {
          setLoading(false);
        }
      });
    }
  });