import {test as baseTest} from '@playwright/test';

interface TestDataForOrder {
  username:string,
  password:string,
  productName:string
}

export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder,testDataForOrder2:TestDataForOrder}>({
  testDataForOrder: {
    username: "Mohd.moin@gmail.com",
    password: "Moin@123",
    productName: "ADIDAS ORIGINAL"
  },
    testDataForOrder2: {
    username: "moin1@gmail.com",
    password: "Moin@123",
    productName: "iphone 13 pro"
  }
});
