import React, { Component } from "react";

class BlankPage extends Component {
  render() {
    return (
      <div>
        <div className="page-header">
          <h3 className="page-title">Blank Page</h3>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="!#" onClick={e => e.preventDefault()}>
                  General Pages
                </a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Blank Page
              </li>
            </ol>
          </nav>
        </div>

        <div className="row">
          <div className="col-12 grid-margin stretch-card">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Main Content</h4>
                <p className="card-description">
                  Layout dasar blank page dengan title, breadcrumb, dan card sebagai container konten utama.
                </p>
                <p>
                  Ubah isi teks ini jika perlu, tetapi pertahankan struktur card sebagai batas konten utama.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default BlankPage;
s