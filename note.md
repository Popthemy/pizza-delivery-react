# GUide to building the feast react app

> npm create vite (start your project using vite)

## install eslint

- npm i eslint vite-plugin-eslint eslint-config-react-app --save-dev
- create a .eslintrc.json file and add  `{ "extends": "react" }` to the file
- inside vite.config include : 
import eslint from "vite-plugin-eslint";
and add 'eslint()' to the array
- clean the folder

## planning an app from scratch
vid 21 module , section 2
- from thinking in react (small apps)
  1. break the desired app into component
  2. build a static version (without state)
  3. Think about state management + data flow

- build large apps
 1. Gather application requirements and features
 2. Divide the application into pages
  - Think about the overall and page-level UI
  - Break the desired UI into component
  - Design and build a static version (no state)
3. Divide the application into feature categories e.g users, menu,(just like say apps in django)
  - Think about state managment+ data handling
4. Decide on what libraries to use (tech stack)

## render as you fetch

- Using the loader of react router dom, the fetch happens at the same time the router is been rendered . more faster.

## render on fetch

- rendering after fetch, fetch first then render


> from the useNavigation()  we can check if an application is currently loading, idle, submitting