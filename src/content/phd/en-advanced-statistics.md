---
lang: en
title: "Advanced Statistics — Regression Exercise"
course: "Advanced Statistical Methods"
topic: "Linear Regression"
summary: "A worked regression example I prepared for a graduate course."
date: 2025-03-15
order: 1
translation: tr-ileri-istatistik-uygulama
---

## Exercise

In this note I share the linear regression example and its solution from a graduate course.

### Problem

Estimate regression coefficients on a dataset using ordinary least squares.

### Steps

1. Load the data and run exploratory analysis
2. Fit the model
3. Check assumptions
4. Interpret the results

```r
model <- lm(y ~ x1 + x2, data = data)
summary(model)
```
