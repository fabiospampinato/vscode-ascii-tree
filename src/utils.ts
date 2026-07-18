
/* IMPORT */

import * as vscode from 'vscode';
import {LANGUAGE_ID} from './constants';

/* MAIN */

const autodetect = ( document: vscode.TextDocument ): void => {

  if ( document.languageId !== 'plaintext' ) return;
  if ( document.lineCount < 3 ) return;
  if ( !hasAsciiTree ( document.getText () ) ) return;

  vscode.languages.setTextDocumentLanguage ( document, LANGUAGE_ID );

};

const getAsciiTreeIndent = ( line: string ): number | undefined => {

  const skipRe = /^[\s│├└─┬┼┤┴|+\-`']+/;
  const match = line.match ( skipRe );

  return match?.[0].length;

};

const getFoldingRangesBy = ( text: string, getIndent: ( line: string ) => number | undefined ): vscode.FoldingRange[] => {

  const lines = text.split ( /\r?\n/ );
  const ranges: vscode.FoldingRange[] = [];
  const stack: { index: number, indent: number }[] = [];

  let lastValidLine = -1;

  for ( let i = 0; i < lines.length; i++ ) {

    const indent = getIndent ( lines[i] );

    if ( indent === undefined ) continue;

    while ( stack.length > 0 && stack[stack.length - 1].indent >= indent ) { // Closing folds with >= indentation

      const top = stack.pop ()!;
      const end = i - 1;

      if ( end > top.index ) {

        const range = new vscode.FoldingRange ( top.index, end );

        ranges.push ( range );

      }

    }

    stack.push ({ index: i, indent });

    lastValidLine = i;

  }

  while ( stack.length > 0 ) { // Closing remaining folds

    const top = stack.pop ()!;

    if ( lastValidLine > top.index ) {

      const range = new vscode.FoldingRange ( top.index, lastValidLine );

      ranges.push ( range );

    }

  }

  return ranges;

};

const hasAsciiTree = ( text: string ): boolean => {

  const treeRe = /([├└│]|\|--|`--|\+--)[^]*?\r?\n[^]*?(\1)/; // Has at least 2 ASCII branches of the same type

  return treeRe.test ( text );

};

/* EXPORT */

export {autodetect, getFoldingRangesBy, getAsciiTreeIndent, hasAsciiTree};

