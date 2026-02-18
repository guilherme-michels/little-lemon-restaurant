import { UPDATE_DATE } from '../actionTypes';

export default function availableTimesReducer(state, action) {
  switch (action.type) {
    case UPDATE_DATE:
      return globalThis.fetchAPI(new Date(action.date));
    default:
      return state;
  }
}