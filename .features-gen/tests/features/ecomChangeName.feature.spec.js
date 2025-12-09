// Generated from: tests\features\ecomChangeName.feature
import { test } from "../../../tests/fixtures/fixtures.js";

test.describe('Change First Name and Last name', () => {

  test('Verify user can update account information successfully', { tag: ['@changeName'] }, async ({ Given, When, Then, And, ecomChangeNamePage, ecomLoginPage }) => { 
    await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
    await And('I click on My account', null, { ecomLoginPage }); 
    await And('I enter E-Mail Address "pranav@testroverautomation.com"', null, { ecomLoginPage }); 
    await And('I enter password "Test1234"', null, { ecomLoginPage }); 
    await When('I click on submit button', null, { ecomLoginPage }); 
    await Then('I should verify url contains "route=account/account"', null, { ecomLoginPage }); 
    await When('I click on Edit your account information', null, { ecomChangeNamePage }); 
    await And('I change first name to "Sharukh"', null, { ecomChangeNamePage }); 
    await And('I change last name to "Khan"', null, { ecomChangeNamePage }); 
    await And('I click on Continue button', null, { ecomChangeNamePage }); 
    await Then('I should see the success message "Success: Your account has been successfully updated."', null, { ecomChangeNamePage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\ecomChangeName.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":["@changeName"],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And I click on My account","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And I enter E-Mail Address \"pranav@testroverautomation.com\"","stepMatchArguments":[{"group":{"start":23,"value":"\"pranav@testroverautomation.com\"","children":[{"start":24,"value":"pranav@testroverautomation.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And I enter password \"Test1234\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Test1234\"","children":[{"start":18,"value":"Test1234","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I click on submit button","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then I should verify url contains \"route=account/account\"","stepMatchArguments":[{"group":{"start":29,"value":"\"route=account/account\"","children":[{"start":30,"value":"route=account/account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When I click on Edit your account information","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And I change first name to \"Sharukh\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Sharukh\"","children":[{"start":24,"value":"Sharukh","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"And I change last name to \"Khan\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Khan\"","children":[{"start":23,"value":"Khan","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"And I click on Continue button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should see the success message \"Success: Your account has been successfully updated.\"","stepMatchArguments":[{"group":{"start":33,"value":"\"Success: Your account has been successfully updated.\"","children":[{"start":34,"value":"Success: Your account has been successfully updated.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end