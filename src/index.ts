
/* IMPORT */

import * as vscode from 'vscode';
import {LANGUAGE_ID} from './constants';
import AsciiTreeFoldingRangeProvider from './provider';
import {autodetect} from './utils';

/* MAIN */

const activate = (): void => {

  /* PROVIDER REGISTRATION */

  const selector = { language: LANGUAGE_ID };
  const provider = new AsciiTreeFoldingRangeProvider ();

  vscode.languages.registerFoldingRangeProvider ( selector, provider );

  /* AUTO-DETECTION */

  vscode.workspace.textDocuments.forEach ( autodetect );

  vscode.workspace.onDidOpenTextDocument ( autodetect );

  vscode.workspace.onDidChangeTextDocument ( event => {
    if ( !event.document.isUntitled ) return;
    autodetect ( event.document );
  });

};

/* EXPORT */

export {activate};
