export const ROUTE_PATH = {
  HOME: '/',
  POST_DETAIL: '/post/:postid',
  WRITE: '/write',
  EDIT: '/edit/:postid',
  NOTFOUND: '/*',
};

export const getPath = {
  post: (postid: number) => ROUTE_PATH.POST_DETAIL.replace(':postid', String(postid)),
  edit: (postid: number) => ROUTE_PATH.EDIT.replace(':postid', String(postid)),
};
